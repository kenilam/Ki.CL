import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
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
 * page and not a second rendering of it. Start the site first (`make run`,
 * with the API and the design system up).
 *
 *   make resume.pdf
 *   make resume.pdf.private OUT=~/Desktop/resume/designed
 *
 * `public` prints the master without a phone number, uploads it to the static
 * bucket named in `gcp/.env`, where the site serves it from, and records what
 * it was made from. Commit the record. It needs `gcloud`, signed in to an
 * account that may write to the bucket. `private` writes every version on
 * Letter and A4 into a folder outside the repository, with the phone number
 * from `KICL_RESUME_PHONE` in `.env`.
 *
 * Nothing is written for a version that runs past two sheets, that was set in
 * the fallback typeface, that did not render, or whose text in the database is
 * not what the files in `App/locales/en-US` say.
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

/** `$t(links.github)`: a line that carries another, as i18next reads it. */
const NESTED = /\$t\(((?:[\w-]+:)?[\w.]+)\)/g;

/** `tree-of-life:experiment` is in that namespace's file. Anything else is the resume's. */
const read = (key: string) => {
  const [name, namespace] = key.split(':').reverse();
  const words = namespace
    ? JSON.parse(
        readFileSync(join(APP, 'locales/en-US', `${namespace}.json`), 'utf8')
      )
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

const countPages = (pdf: Buffer) => {
  return (
    pdf.toString('latin1').match(/\/Type\s*\/Page(?![A-Za-z])/g)?.length ?? 0
  );
};

/** Prints one job. Returns the page count, or why nothing was written. */
const print = async (tab: Tab, job: Job): Promise<number | string> => {
  const { file, paper, phone, version } = job;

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

  if (ready.fingerprint !== expected(version)) {
    return 'The page does not say what the files in App/locales/en-US say. Send them: make words.';
  }

  if (!ready.face) {
    return `${Object.keys(FACES).join(' or ')} did not load, so the page is in the fallback typeface.`;
  }

  // The page links within the site by path. A PDF read anywhere needs the full
  // address, and a path would resolve against the local server it was
  // printed from.
  await tab.send('Runtime.evaluate', {
    expression: `document.querySelectorAll('a[href^="/"]:not([href^="//"])').forEach((link) => {
      link.setAttribute('href', ${JSON.stringify(PUBLIC_ORIGIN)} + link.getAttribute('href'));
    })`,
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

  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, pdf);

  console.info(
    [
      version.slug.padEnd(13),
      paper.padEnd(7),
      `${pages} pages`,
      `${Math.round(pdf.length / 1024)} KB`.padStart(7),
      file,
    ].join('  ')
  );

  return pages;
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
  const out = values.out ?? fail('Say where they go: OUT=~/Desktop/resume');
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
          resolve(out),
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

/** Prints every job in one Chrome, and returns the last page count. */
const run = async () => {
  const chrome = await launch();

  const refused: string[] = [];

  let pages = 0;

  try {
    for (const job of jobs) {
      // A tab each, so one job's phone number is never left behind for the next.
      const tab = await chrome.open();

      const outcome = await print(tab, job);

      await tab.close();

      if (typeof outcome === 'string') {
        refused.push(`${job.version.slug} on ${job.paper}: ${outcome}`);
      } else {
        pages = outcome;
      }
    }
  } finally {
    await chrome.close();
  }

  if (refused.length) {
    fail(
      `Not written:\n${refused
        .map((line) => {
          return `  ${line}`;
        })
        .join('\n')}`
    );
  }

  return pages;
};

run()
  .then((pages) => {
    if (command !== 'public') {
      return;
    }

    // Before the record: the page offers the file once the record matches.
    upload(STAGED);

    const record = {
      // The local date, as year-month-day.
      exported: new Date().toLocaleDateString('en-CA'),
      fingerprint: expected(MASTER),
      pages,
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
