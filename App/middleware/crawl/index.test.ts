import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, test } from 'node:test';

import { EXPERIMENTS, PAGES, POSTS, TOPICS } from '@/views/routes';

import { card, crawl, head, status, twin } from '.';
import { preview, previews } from './previews';

const SHELL = readFileSync(
  new URL('../../index.html', import.meta.url),
  'utf8'
);

// Before the API has answered, and after, with a word for each key it is asked for.
const UNLOADED = {
  word: () => {
    return undefined;
  },
};
const LOADED = {
  word: (namespace: string, key: string) => {
    return `${namespace} ${key}`;
  },
};

describe('crawl', () => {
  test('robots.txt lets crawlers in, keeps them off private pages and names the sitemap', () => {
    const { body } = crawl('/robots.txt', { gated: false, texts: UNLOADED });

    assert.match(body, /^Allow: \/$/m);
    assert.match(body, /^Disallow: \/me$/m);
    assert.match(body, /^Disallow: \/resume\/$/m);
    assert.match(body, /^Sitemap: https:\/\/ki-cl\.com\/sitemap\.xml$/m);
  });

  test('a copy behind the gate turns every crawler away', () => {
    assert.equal(
      crawl('/robots.txt', { gated: true, texts: UNLOADED }).body,
      'User-agent: *\nDisallow: /\n'
    );
  });

  test('sitemap.xml lists every public page and no private one', () => {
    const { body } = crawl('/sitemap.xml', { gated: false, texts: UNLOADED });
    const public_ = [
      PAGES.resume,
      ...EXPERIMENTS.map(({ to }) => {
        return to;
      }),
      ...TOPICS.map(({ to }) => {
        return to;
      }),
      PAGES.blog,
      ...POSTS.map(({ to }) => {
        return to;
      }),
    ];

    public_.forEach((path) => {
      assert.ok(body.includes(`<loc>https://ki-cl.com${path}</loc>`), path);
    });
    assert.ok(!body.includes(`ki-cl.com${PAGES.me}<`));
  });

  test('llms.txt has a title, a summary and no unfilled words', () => {
    [UNLOADED, LOADED].forEach((texts) => {
      const { body } = crawl('/llms.txt', { gated: false, texts });

      assert.match(body, /^# .+\n\n> .+/);
      assert.ok(!/\{\{|\$t\(/.test(body), body);
    });
  });

  test('every page has its own title and description, with no unfilled words', () => {
    previews(LOADED).forEach(({ description, title, to }) => {
      assert.ok(title && description, to);
      assert.ok(!/\{\{|\$t\(|\*\*/.test(`${title} ${description}`), to);
    });
  });

  test("an experiment's preview is its own words, and the home page's until the API has them", () => {
    const [experiment] = EXPERIMENTS;

    assert.equal(
      preview(experiment.to, LOADED).title,
      `${experiment.namespace} experiment`
    );
    assert.equal(
      preview(experiment.to, UNLOADED).title,
      preview(PAGES.home, UNLOADED).title
    );
  });

  test("the shell's tags name the page that was asked for", () => {
    const [post] = POSTS;
    const html = head(SHELL, post.to, UNLOADED);

    assert.ok(!html.includes('{{page.'));
    assert.match(html, /property="og:type" content="article"/);
    assert.ok(html.includes(`content="https://ki-cl.com${post.to}"`));
    assert.ok(html.includes(`content="https://ki-cl.com/og${post.to}.png"`));
  });

  test('a path inside a page gets that page’s words and card, and its own URL', () => {
    const [experiment] = EXPERIMENTS;
    const path = `${experiment.to}/anything`;
    const html = head(SHELL, path, LOADED);

    assert.ok(html.includes(`content="https://ki-cl.com${path}"`));
    assert.ok(
      html.includes(`content="https://ki-cl.com/og${experiment.to}.png"`)
    );
    assert.match(html, /property="og:type" content="website"/);
  });

  test('each page has its own title and names its one address', () => {
    const html = head(SHELL, `${PAGES.about}/`, UNLOADED);

    assert.match(html, /<title>[^<{]+ - Ki\.CL<\/title>/);
    assert.ok(
      html.includes(
        `<link rel="canonical" href="https://ki-cl.com${PAGES.about}" />`
      )
    );
  });

  test('an address that is no page is titled as not found', () => {
    const html = head(SHELL, '/nope', UNLOADED);

    assert.ok(html.includes('<title>Page not found - Ki.CL</title>'));
  });

  test('the home page is titled with the owner\u2019s name and role', () => {
    const html = head(SHELL, PAGES.home, UNLOADED);

    assert.ok(
      html.includes('<title>Keni Lam, design technologist - Ki.CL</title>')
    );
  });

  test('the private portfolio is titled as its page titles itself', () => {
    const html = head(SHELL, '/portfolio/moonshot', UNLOADED);

    assert.ok(html.includes('<title>Private portfolio - Ki.CL</title>'));
  });

  test('a post states that it is an article, who wrote it and when', () => {
    const [post] = POSTS;
    const [, json] =
      head(SHELL, post.to, UNLOADED).match(
        /<script type="application\/ld\+json">([^<]+)<\/script>/
      ) ?? [];
    const graph: {
      '@type': string;
      dateModified?: string;
      datePublished?: string;
      keywords?: string[];
    }[] = JSON.parse(json)['@graph'];

    assert.deepEqual(
      graph.map((node) => {
        return node['@type'];
      }),
      ['BlogPosting', 'BreadcrumbList']
    );
    assert.equal(graph[0].datePublished, post.published);
    assert.equal(graph[0].keywords?.length, post.tags.length);
    assert.equal(graph[0].dateModified, post.modified ?? post.published);
  });

  test('sitemap.xml dates a post by the day it last changed', () => {
    const [post] = POSTS;
    const { body } = crawl('/sitemap.xml', { gated: false, texts: UNLOADED });

    assert.ok(
      body.includes(
        `<loc>https://ki-cl.com${post.to}</loc><lastmod>${post.modified ?? post.published}</lastmod>`
      )
    );
  });

  test('a path is answered as the client routes it', () => {
    const [experiment] = EXPERIMENTS;

    assert.deepEqual(status(PAGES.home), { status: 200 });
    assert.deepEqual(status(`${PAGES.about}/`), { status: 200 });
    assert.deepEqual(status(`${experiment.to}/anything`), { status: 200 });
    assert.deepEqual(status(`${PAGES.me}/password`), { status: 200 });
    assert.deepEqual(status(`${PAGES.blog}/nothing`), {
      status: 302,
      to: PAGES.blog,
    });
    assert.deepEqual(status('/portfolio'), { status: 200 });
    assert.deepEqual(status('/portfolio/moonshot/anything'), { status: 200 });
    assert.deepEqual(status('/portfolio/nothing'), {
      status: 302,
      to: '/portfolio',
    });
    assert.deepEqual(status('/nothing'), { status: 404 });
    assert.deepEqual(status('/nothing/at/all'), { status: 404 });
  });

  test("the shell holds the page's words, its children and the menu", () => {
    const html = head(SHELL, PAGES.blog, UNLOADED);
    const [post] = POSTS;

    assert.ok(!html.includes('{{page.'));
    assert.match(html, /<html lang="en-US" dir="ltr">/);
    assert.match(html, /<main class="kicl-first-paint-words">/);
    assert.match(html, /<h1>[^<]+<\/h1><p>[^<]+<\/p><ul><li>/);
    assert.ok(html.includes(`<a href="${post.to}">`));
    assert.ok(html.includes(`<nav><ul><li><a href="${PAGES.home}">`));
  });

  test("an outlined page's words are written in the reader's language", () => {
    const html = head(SHELL, PAGES.about, { ...LOADED, language: 'de' });

    assert.match(html, /<html lang="de" dir="ltr">/);
    assert.match(html, /<h2>about title_[a-z_]+<\/h2>/);
  });

  test('a language read from right to left sets the direction', () => {
    const html = head(SHELL, PAGES.about, { ...LOADED, language: 'ar' });

    assert.match(html, /<html lang="ar" dir="rtl">/);
  });

  test('a tag written in a line is shown as text', () => {
    const texts = {
      word: (namespace: string, key: string) => {
        return key === 'lead_material'
          ? 'a <dialog> and `<b>`'
          : `${namespace} ${key}`;
      },
    };

    assert.ok(
      head(SHELL, PAGES.about, texts).includes(
        '<p>a &lt;dialog> and <code>&lt;b&gt;</code></p>'
      )
    );
  });

  test('each indexed page has a Markdown twin with no unfilled words, and nothing else has', () => {
    const body = twin(`${PAGES.resume}.md`, UNLOADED);

    assert.match(body ?? '', /^# .+\n\n/);
    assert.ok(!/\$t\(|\{\{/.test(body ?? ''), body ?? '');
    assert.match(
      twin('/index.md', UNLOADED) ?? '',
      /\]\(https:\/\/ki-cl\.com\//
    );
    assert.equal(twin(`${PAGES.me}.md`, UNLOADED), null);
    assert.equal(twin('/nothing.md', UNLOADED), null);
  });

  test('a card is drawn for each page and for nothing else', async () => {
    const png = await card('/og.png', UNLOADED);

    assert.equal(png?.toString('ascii', 1, 4), 'PNG');
    assert.equal(await card('/og/nothing.png', UNLOADED), null);
    assert.equal(
      await card(`/og${PAGES.experiments}/anything.png`, UNLOADED),
      null
    );
  });
});
