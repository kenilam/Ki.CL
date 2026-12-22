import assert from 'node:assert/strict';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import { after, before, beforeEach, describe, mock, test } from 'node:test';

import express from 'express';

import { noted } from '.';
import { named } from './agents';

const CHROME =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36';
const GPTBOT =
  'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.3; +https://openai.com/gptbot';
const UNLISTED = 'NewReader/0.1 (+https://example.com/reader)';

describe('a reader’s name', () => {
  test('is the list’s name for a reader on it', () => {
    assert.equal(named(GPTBOT), 'GPTBot');
    assert.equal(named('Mozilla/5.0 (compatible; claudebot/1.0)'), 'ClaudeBot');
  });

  test('is the user agent as sent for a program the list doesn’t have', () => {
    assert.equal(named(UNLISTED), UNLISTED);
    assert.equal(named('curl/8.7.1'), 'curl/8.7.1');
  });

  test('is null for a browser, and for no user agent', () => {
    assert.equal(named(CHROME), null);
    assert.equal(named(undefined), null);
  });
});

describe('an answer to a reader', () => {
  const app = express();
  const server = http.createServer(app);
  const log = mock.method(console, 'log', () => {});

  const get = (path: string, userAgent: string) => {
    const { port } = server.address() as AddressInfo;

    return new Promise<void>((resolve) => {
      http.get(
        { headers: { 'user-agent': userAgent }, path, port },
        (response) => {
          response.resume();
          response.on('end', resolve);
        }
      );
    });
  };

  const lines = () => {
    return log.mock.calls.map(({ arguments: [line] }) => {
      return JSON.parse(String(line)).analytics;
    });
  };

  before(async () => {
    app.get('/about.md', noted('twin'), (_request, response) => {
      response.send('words');
    });

    app.get('/gone', noted('page'), (_request, response) => {
      response.sendStatus(404);
    });

    await new Promise<void>((resolve) => {
      server.listen(0, resolve);
    });
  });

  beforeEach(() => {
    log.mock.resetCalls();
  });

  after(() => {
    server.close();
    log.mock.restore();
  });

  test('gets one line with the name, the path, the form and the status', async () => {
    await get('/about.md?from=somewhere', GPTBOT);

    assert.deepEqual(lines(), [
      {
        type: 'read',
        path: '/about.md',
        reader: 'GPTBot',
        form: 'twin',
        status: 200,
      },
    ]);
  });

  test('gets its line when the page isn’t there', async () => {
    await get('/gone', UNLISTED);

    assert.deepEqual(lines(), [
      {
        type: 'read',
        path: '/gone',
        reader: UNLISTED,
        form: 'page',
        status: 404,
      },
    ]);
  });

  test('gets none when a browser asked', async () => {
    await get('/about.md', CHROME);

    assert.deepEqual(lines(), []);
  });
});
