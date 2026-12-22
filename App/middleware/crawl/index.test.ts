import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, test } from 'node:test';

import { EXPERIMENTS, PAGES, POSTS, TOPICS } from '@/views/routes';

import { card, crawl, head, status } from '.';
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

    assert.match(html, /<title>.+ - \{\{document_title\}\}<\/title>/);
    assert.ok(
      html.includes(
        `<link rel="canonical" href="https://ki-cl.com${PAGES.about}" />`
      )
    );
  });

  test('a post states that it is an article, who wrote it and when', () => {
    const [post] = POSTS;
    const [, json] =
      head(SHELL, post.to, UNLOADED).match(
        /<script type="application\/ld\+json">([^<]+)<\/script>/
      ) ?? [];
    const graph: { '@type': string; datePublished?: string }[] =
      JSON.parse(json)['@graph'];

    assert.deepEqual(
      graph.map((node) => {
        return node['@type'];
      }),
      ['BlogPosting', 'BreadcrumbList']
    );
    assert.equal(graph[0].datePublished, post.published);
  });

  test('sitemap.xml dates a post by the day it was published', () => {
    const [post] = POSTS;
    const { body } = crawl('/sitemap.xml', { gated: false, texts: UNLOADED });

    assert.ok(
      body.includes(
        `<loc>https://ki-cl.com${post.to}</loc><lastmod>${post.published}</lastmod>`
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
    assert.deepEqual(status('/nothing'), { status: 404 });
    assert.deepEqual(status('/nothing/at/all'), { status: 404 });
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
