import { execFileSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

import * as dotenv from 'dotenv';

// Relative, not `@/`: this runs under tsx, outside Vite and its aliases.
import { FILE, OBJECT, PATH, PHONE_KEY } from '@/views/resume/constants';
import COMMON from '@/locales/en-US/common.json';
import RESUME from '@/locales/en-US/resume.json';
import {
  MASTER,
  VERSIONS,
  fingerprint,
  resolve as withText,
} from '@/views/resume/context';
import type { Context, Key, Version } from '@/views/resume/context';

import { launch, type Tab } from './chrome';

/**
 * Prints the resume to PDF from the site running locally, so the PDF is the
 * page and not a second rendering of it.
 *
 * The site has to be one its headless Chrome can get a session from, and it
 * never passes Turnstile. So no deployed api will do: start a Ki.CL-api on
 * this machine with Cloudflare's always-pass `TURNSTILE_SECRET_KEY`, then
 * this site with the matching test `TURNSTILE_SITE_KEY` and `KICL_API_URL`
 * at that api, and name the site with `--url`.
 *
 *   make resume.pdf
 *   make resume.pdf.private OUT=/Users/me/Desktop/resume
 *
 * `public` prints the master without a phone number, uploads it to the static
 * bucket named in `gcp/.env`, where the site serves it from, and records what
 * it was made from. Commit the record. It needs `gcloud`, signed in to an
 * account that may write to the bucket. `private` writes every version on
 * Letter and A4 into a folder outside the repository, with the phone number
 * from `KICL_RESUME_PHONE` in `.env`. The folder holds one set: the versions
 * already there move into its `archive/<year-month-day-hour-minute-second>`,
 * named for the moment they were replaced.
 *
 * A version is refused when it runs past two sheets, was set in the fallback
 * typeface, did not render, or when its text in the database is not what the
 * files in `App/locales/en-US` say. One refusal and nothing is written or
 * moved, so the folder never holds parts of two sets.
 */

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '../../../..');
const APP = join(ROOT, 'App');

dotenv.config({ path: join(ROOT, '.env'), quiet: true });

/** In inches, which is what the protocol takes. */
const PAPERS = {
  a4: { height: 11.69, width: 8.27 },
  letter: { height: 11, width: 8.5 },
} as const;

type Paper = keyof typeof PAPERS;

const MAX_PAGES = 2;

/** The typefaces and the weights the page sets text in: headings, then body. */
const FACES = {
  'Barlow Semi Condensed': ['600', '700'],
  Barlow: ['400', '600'],
};

/** The first request to a cold dev server compiles the route. */
const READY_MS = 90_000;

const NAME = 'keni-lam-resume';

const ARCHIVE = 'archive';

/** Where the site is published, which the links in a PDF point to. */
const PUBLIC_ORIGIN = 'https://ki-cl.com';

/** The public PDF before it is uploaded. `.temp` is not in git. */
const STAGED = join(ROOT, '.temp', OBJECT);

/**
 * Copies the public PDF into the static bucket, over the last one. The bucket
 * and its project are named in `gcp/.env`, which is not in git. The object
 * keeps the bucket's default caching: revalidated on every request, so a new
 * export is what the next reader gets.
 */
const upload = (file: string) => {
  const { PROJECT, STATIC_BUCKET } = dotenv.parse(
    readFileSync(join(ROOT, 'gcp', '.env'))
  );

  if (!PROJECT || !STATIC_BUCKET) {
    fail('gcp/.env needs PROJECT and STATIC_BUCKET to upload the PDF.');
  }

  execFileSync(
    'gcloud',
    [
      'storage',
      'cp',
      file,
      `gs://${STATIC_BUCKET}/${OBJECT}`,
      '--content-type=application/pdf',
      `--project=${PROJECT}`,
    ],
    { stdio: 'inherit' }
  );
};

type Job = {
  file: string;
  paper: Paper;
  phone?: string;
  version: Version;
};

type Printed = {
  job: Job;
  pages: number;
  pdf: Buffer;
};

type Ready = {
  face: boolean;
  fingerprint: string | null;
  version: string | null;
};

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: {
    out: { type: 'string' },
    url: { type: 'string' },
  },
});

const out = values.out ? resolve(values.out) : '';

/** `$t(links.github)`: a line that carries another, as i18next reads it. */
const NESTED = /\$t\(((?:[\w-]+:)?[\w.]+)\)/g;

const toFile = (namespace: string) => {
  return join(APP, 'locales/en-US', `${namespace}.json`);
};

/**
 * The namespaces the resume takes a word from that have no file here: they
 * are another unit's, such as `arm`, and that unit keeps its own English.
 */
const THEIRS = [
  ...new Set(
    [...JSON.stringify(RESUME).matchAll(NESTED)]
      .map(([, key]) => {
        return key.split(':');
      })
      .filter(([namespace, name]) => {
        return name && !existsSync(toFile(namespace));
      })
      .map(([namespace]) => {
        return namespace;
      })
  ),
];

/** Another unit's words by `namespace:field`, as the site's API gave them. */
const theirs = new Map<string, string>();

/**
 * `tree-of-life:experiment` is in that namespace's file, and another unit's
 * word is what the site gave. Anything else is the resume's.
 */
const read = (key: string) => {
  const [name, namespace] = key.split(':').reverse();

  if (THEIRS.includes(namespace)) {
    return theirs.get(key);
  }

  const words = namespace
    ? JSON.parse(readFileSync(toFile(namespace), 'utf8'))
    : RESUME;

  return name.split('.').reduce<unknown>((branch, step) => {
    return (branch as Record<string, unknown> | undefined)?.[step];
  }, words) as string | undefined;
};

/**
 * A line as the files have it: the version's own wording when there is one,
 * as i18next picks it by context. The page has it from the database.
 */
const written = (key: Key, context: Context): string => {
  return (read(`${key}_${context}`) ?? read(key) ?? key).replace(
    NESTED,
    (_, nested: Key) => {
      return written(nested, context);
    }
  );
};

/** What the page's fingerprint is when the database holds what the files say. */
const expected = (version: Version) => {
  return fingerprint(
    withText(version, written, (organisation) => {
      return COMMON[`organisation_${organisation}`];
    })
  );
};

const fail = (message: string): never => {
  console.error(message);
  process.exit(1);
};

/** Where `make run` serves the site: the same address the Vite config opens. */
const localUrl = () => {
  const { domain, host } = JSON.parse(
    readFileSync(join(APP, 'app.config.json'), 'utf8')
  );

  const port = process.env.PORT || fail('PORT is not set in .env');

  return `https://${host}.${domain}:${port}`;
};

const base = (values.url ?? localUrl()).replace(/\/$/, '');

const toUrl = ({ slug }: Version) => {
  return slug === MASTER.slug ? `${base}/${PATH}` : `${base}/${PATH}/${slug}`;
};

/**
 * Runs in the page. Waits for the version to render and for the brand
 * typeface to load in each weight, then reports what it found. `check()` is
 * no use here: it is true for a family that was never declared.
 */
const READY = `(async () => {
  const until = Date.now() + ${READY_MS};
  const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const article = () => document.querySelector('article[data-version]');
  // Each row loads the layout for the window's width, behind a spinner. One
  // inside what paper leaves out, such as a picture still loading, can stay.
  const settled = () =>
    ![...document.querySelectorAll('article[data-version] .kicl--components--spinner')].some(
      (spinner) => !spinner.closest('.kicl-print-hidden')
    );
  const weightOf = (face) =>
    ({ bold: '700', normal: '400' })[face.weight] ?? face.weight;
  const loaded = () =>
    Object.entries(${JSON.stringify(FACES)}).every(([family, weights]) =>
      weights.every((weight) =>
        [...document.fonts].some(
          (face) =>
            face.family.replace(/["']/g, '') === family &&
            weightOf(face) === weight &&
            face.status === 'loaded'
        )
      )
    );

  while (Date.now() < until && !(article() && settled() && loaded())) {
    await pause(100);
  }

  await document.fonts.ready;
  // One more turn, so the last face to arrive is laid out before the print.
  await pause(200);

  return {
    face: loaded(),
    fingerprint: article()?.dataset.fingerprint ?? null,
    version: article()?.dataset.version ?? null,
  };
})()`;

/**
 * Runs in the page. Asks the site's API for the English of the namespaces
 * that are another unit's, the way the page asks for its own words.
 */
const WORDS = `(async () => {
  const response = await fetch('/api', {
    method: 'POST',
    headers: { 'Accept-Language': 'en-US', 'Content-Type': 'application/json' },
    body: JSON.stringify({
      operationName: 'kicl_i18nTranslations',
      query: 'query kicl_i18nTranslations($namespaces: [String!]!) { i18nTranslations(namespaces: $namespaces) { namespace field value } }',
      variables: { namespaces: ${JSON.stringify(THEIRS)} },
    }),
  });

  return (await response.json()).data?.i18nTranslations ?? [];
})()`;

type Word = { field: string; namespace: string; value: string };

const countPages = (pdf: Buffer) => {
  return (
    pdf.toString('latin1').match(/\/Type\s*\/Page(?![A-Za-z])/g)?.length ?? 0
  );
};

/** Prints one job. Returns the PDF, or why it was refused. */
const print = async (tab: Tab, job: Job): Promise<Printed | string> => {
  const { paper, phone, version } = job;

  // Scripts registered for new documents only run once the page domain is on.
  await tab.send('Page.enable');

  if (phone) {
    // Before any script of the page's: the contact line reads it as it renders.
    await tab.send('Page.addScriptToEvaluateOnNewDocument', {
      source: `try { localStorage.setItem(${JSON.stringify(PHONE_KEY)}, ${JSON.stringify(phone)}); } catch {}`,
    });
  }

  const { errorText } = await tab.send<{ errorText?: string }>(
    'Page.navigate',
    { url: toUrl(version) }
  );

  if (errorText) {
    return `${toUrl(version)} did not load (${errorText}). Is the site running?`;
  }

  const { result } = await tab.send<{ result: { value?: Ready } }>(
    'Runtime.evaluate',
    { awaitPromise: true, expression: READY, returnByValue: true }
  );

  const ready = result.value;

  if (ready?.version !== version.slug) {
    return `${toUrl(version)} did not render the ${version.slug} version.`;
  }

  if (THEIRS.length && !theirs.size) {
    const words = await tab.send<{ result: { value?: Word[] } }>(
      'Runtime.evaluate',
      { awaitPromise: true, expression: WORDS, returnByValue: true }
    );

    for (const { field, namespace, value } of words.result.value ?? []) {
      theirs.set(`${namespace}:${field}`, value);
    }
  }

  if (ready.fingerprint !== expected(version)) {
    return 'The page does not say what the files in App/locales/en-US say. Send them: make words.';
  }

  if (!ready.face) {
    return `${Object.keys(FACES).join(' or ')} did not load, so the page is in the fallback typeface.`;
  }

  // The page links within the site by path. A PDF read anywhere needs the full
  // address, and a path would resolve against the local server it was
  // printed from. The dev server's type checker draws its errors over the
  // page, and they would print with it.
  await tab.send('Runtime.evaluate', {
    expression: `document.querySelectorAll('a[href^="/"]:not([href^="//"])').forEach((link) => {
      link.setAttribute('href', ${JSON.stringify(PUBLIC_ORIGIN)} + link.getAttribute('href'));
    });
    document.querySelector('vite-plugin-checker-error-overlay')?.remove();`,
  });

  // The margins are the page's own, from `@page`. These only stop Chrome adding its default.
  const { data } = await tab.send<{ data: string }>('Page.printToPDF', {
    displayHeaderFooter: false,
    generateTaggedPDF: true,
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
    marginTop: 0,
    paperHeight: PAPERS[paper].height,
    paperWidth: PAPERS[paper].width,
    printBackground: true,
  });

  const pdf = Buffer.from(data, 'base64');
  const pages = countPages(pdf);

  if (pages > MAX_PAGES) {
    return `${pages} pages on ${paper}. The limit is ${MAX_PAGES}: shorten it, or lower --kicl-print-font-size.`;
  }

  return { job, pages, pdf };
};

const write = ({ job, pages, pdf }: Printed) => {
  mkdirSync(dirname(job.file), { recursive: true });
  writeFileSync(job.file, pdf);

  console.info(
    [
      job.version.slug.padEnd(13),
      job.paper.padEnd(7),
      `${pages} pages`,
      `${Math.round(pdf.length / 1024)} KB`.padStart(7),
      job.file,
    ].join('  ')
  );
};

/** The folder itself, or the first `-copy-1`, `-copy-2` that is not taken. */
const free = (folder: string) => {
  if (!existsSync(folder)) {
    return folder;
  }

  let copy = 1;

  while (existsSync(`${folder}-copy-${copy}`)) {
    copy += 1;
  }

  return `${folder}-copy-${copy}`;
};

/** Moves the versions already in the folder into its archive, under the time of the move. */
const archive = (out: string) => {
  const replaced = VERSIONS.filter(({ slug }) => {
    return existsSync(join(out, slug));
  });

  if (!replaced.length) {
    return;
  }

  // Sweden writes a local time as `2027-01-20 14:05:09`.
  const now = new Date().toLocaleString('sv-SE').replace(/[ :]/g, '-');
  const named = join(out, ARCHIVE, now);
  const folder = free(named);

  if (folder !== named) {
    console.warn(`${named} is taken, so the archive folder is a copy.`);
  }

  mkdirSync(folder, { recursive: true });

  for (const { slug } of replaced) {
    renameSync(join(out, slug), join(folder, slug));
  }

  console.info(`archived  ${folder}`);
};

const [command] = positionals;

const jobs: Job[] = [];

if (command === 'public') {
  jobs.push({
    file: STAGED,
    paper: 'letter',
    version: MASTER,
  });
} else if (command === 'private') {
  if (!out) {
    fail('Say where they go: OUT=<folder>');
  }

  const phone = process.env.KICL_RESUME_PHONE?.trim() || undefined;

  if (!phone) {
    console.warn(
      'KICL_RESUME_PHONE is not set, so these carry no phone number.'
    );
  }

  for (const version of VERSIONS) {
    for (const paper of ['letter', 'a4'] as const) {
      jobs.push({
        // One name in every folder, so the file says nothing about its version.
        file: join(
          out,
          version.slug,
          paper === 'letter' ? `${NAME}.pdf` : `${NAME}-${paper}.pdf`
        ),
        paper,
        phone,
        version,
      });
    }
  }
} else {
  fail('Usage: cli.ts public | cli.ts private --out <folder> [--url <site>]');
}

/** Prints every job in one Chrome. Stops the run when one was refused. */
const run = async () => {
  const chrome = await launch();

  const refused: string[] = [];
  const printed: Printed[] = [];

  try {
    for (const job of jobs) {
      // A tab each, so one job's phone number is never left behind for the next.
      const tab = await chrome.open();

      const outcome = await print(tab, job);

      await tab.close();

      if (typeof outcome === 'string') {
        refused.push(`${job.version.slug} on ${job.paper}: ${outcome}`);
      } else {
        printed.push(outcome);
      }
    }
  } finally {
    await chrome.close();
  }

  if (refused.length) {
    fail(
      `Nothing was written. Refused:\n${refused
        .map((line) => {
          return `  ${line}`;
        })
        .join('\n')}`
    );
  }

  return printed;
};

run()
  .then((printed) => {
    if (command !== 'public') {
      archive(out);
      printed.forEach(write);

      return;
    }

    const [master] = printed;

    write(master);

    // Before the record: the page offers the file once the record matches.
    upload(STAGED);

    const record = {
      // The local date, as year-month-day.
      exported: new Date().toLocaleDateString('en-CA'),
      fingerprint: expected(MASTER),
      pages: master.pages,
    };

    writeFileSync(
      join(HERE, '../exported.json'),
      `${JSON.stringify(record, null, 2)}\n`
    );

    console.info(`Uploaded to ${FILE}. Commit App/views/resume/exported.json.`);
  })
  .catch((error: unknown) => {
    fail(error instanceof Error ? error.message : String(error));
  });
