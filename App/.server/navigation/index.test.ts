import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { after, before, describe, test } from 'node:test';

import express from 'express';

import { createNavigation } from './index';

const app = express();

app.use(
  createNavigation({
    fill: (page) => {
      return page;
    },
  })
);

// Stands in for the proxy, which replaces `Vary` with the service's own.
app.use((_, response) => {
  response.setHeader('Vary', 'Accept-Encoding');
  response.send('file');
});

const server = app.listen(0);

const ask = (path: string, dest?: string) => {
  const { port } = server.address() as AddressInfo;

  return fetch(`http://localhost:${port}${path}`, {
    headers: dest ? { 'Sec-Fetch-Dest': dest } : {},
  });
};

describe('navigation', () => {
  before(() => {
    return new Promise((resolve) => {
      return server.once('listening', resolve);
    });
  });
  after(() => {
    return server.close();
  });

  test('a script opened as a page is refused with the gate page', async () => {
    const response = await ask('/design/client/remoteEntry.js', 'document');

    assert.equal(response.status, 403);
    assert.match(await response.text(), /<h1>403<\/h1>/);
    assert.equal(response.headers.get('cache-control'), 'no-store');
  });

  test('a script loaded by a page is sent, and varies by how it was asked for', async () => {
    const response = await ask('/design/client/remoteEntry.js', 'script');

    assert.equal(response.status, 200);
    assert.equal(
      response.headers.get('vary'),
      'Accept-Encoding, Sec-Fetch-Dest'
    );
  });

  test("a remote's manifest opened as a page is refused, and sent when a page fetches it", async () => {
    const opened = await ask('/design/client/mf-manifest.json', 'document');
    const fetched = await ask('/design/client/mf-manifest.json', 'empty');

    assert.equal(opened.status, 403);
    assert.equal(fetched.status, 200);
  });

  test('a browser that does not say is sent the file', async () => {
    assert.equal((await ask('/assets/index-abc.css')).status, 200);
  });

  test('pages and files people open are left alone', async () => {
    for (const path of ['/portfolio', '/assets/static/resume.pdf']) {
      const response = await ask(path, 'document');

      assert.equal(response.status, 200);
      assert.equal(response.headers.get('vary'), 'Accept-Encoding');
    }
  });
});
