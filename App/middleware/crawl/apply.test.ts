import assert from 'node:assert/strict';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import { after, before, describe, mock, test } from 'node:test';

import express from 'express';

import { EXPERIMENTS } from '@/views/routes';

import { createTexts } from '@/middleware/texts';

import { applyCrawl } from '.';
import { toTwin } from './constants';

type Asked = { variables: { namespaces: string[] } };

const UNIT = EXPERIMENTS.find(({ namespace }) => {
  return namespace === 'daylight';
});

describe('crawl, while a unit’s words are missing', () => {
  const api = { cold: true };
  const app = express();
  const server = http.createServer(app);

  const get = (path: string) => {
    const { port } = server.address() as AddressInfo;

    return new Promise<http.IncomingMessage>((resolve) => {
      http.get({ path, port }, (response) => {
        response.resume();
        resolve(response);
      });
    });
  };

  before(async () => {
    mock.method(console, 'warn', () => {});
    mock.method(globalThis, 'fetch', async (_: unknown, init?: RequestInit) => {
      if (api.cold) {
        throw new Error('cold');
      }

      const { variables }: Asked = JSON.parse(String(init?.body));

      return new Response(
        JSON.stringify({
          data: {
            i18nTranslations: variables.namespaces.flatMap((namespace) => {
              return ['description', 'experiment', 'summary'].map((field) => {
                return { field, namespace, value: `${namespace} ${field}` };
              });
            }),
          },
        }),
        { headers: { 'content-language': 'en-US' } }
      );
    });

    applyCrawl(app, {
      gated: false,
      texts: createTexts({ key: 'key', url: 'http://api.test' }),
    });

    await new Promise<void>((resolve) => {
      server.listen(0, resolve);
    });
  });

  after(() => {
    mock.restoreAll();
    server.close();
  });

  test('its twin and the list of pages ask the reader back, and keep nothing', async () => {
    assert.ok(UNIT);

    for (const path of [toTwin(UNIT.to), '/llms.txt']) {
      const { headers, statusCode } = await get(path);

      assert.equal(statusCode, 503, path);
      assert.equal(headers['retry-after'], '10', path);
      assert.equal(headers['cache-control'], 'no-store', path);
    }
  });

  test('a document that reads no words still answers', async () => {
    const { statusCode } = await get('/sitemap.xml');

    assert.equal(statusCode, 200);
  });

  test('they answer once the words arrive', async () => {
    assert.ok(UNIT);

    api.cold = false;

    for (const path of [toTwin(UNIT.to), '/llms.txt']) {
      const { headers, statusCode } = await get(path);

      assert.equal(statusCode, 200, path);
      assert.equal(headers['retry-after'], undefined, path);
    }
  });
});
