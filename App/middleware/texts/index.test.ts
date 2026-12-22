import assert from 'node:assert/strict';
import { afterEach, describe, mock, test } from 'node:test';

import { createTexts } from '.';

type Asked = { variables: { namespaces: string[] } };

const answer = (body: object) => {
  return new Response(JSON.stringify(body), {
    headers: { 'content-language': 'de-DE' },
  });
};

const asked = (calls: { arguments: unknown[] }[]) => {
  return calls.map(({ arguments: [, init] }) => {
    const { variables }: Asked = JSON.parse(String((init as RequestInit).body));

    return variables.namespaces;
  });
};

describe('texts', () => {
  afterEach(() => {
    mock.restoreAll();
  });

  test('asks for no more namespaces at once than the API answers, and holds every answer', async () => {
    const fetched = mock.method(globalThis, 'fetch', async (_, init) => {
      const { variables }: Asked = JSON.parse(String(init?.body));

      return answer({
        data: {
          i18nTranslations: variables.namespaces.map((namespace) => {
            return { field: 'experiment', namespace, value: `${namespace}!` };
          }),
        },
      });
    });
    const texts = createTexts({ key: 'key', url: 'http://api.test' });

    texts.word('a-unit', 'experiment');
    await texts.load('de');

    const groups = asked(fetched.mock.calls);

    assert.ok(groups.length > 1);
    assert.ok(
      groups.every((group) => {
        return group.length <= 16;
      })
    );
    assert.equal(texts.word('a-unit', 'experiment', 'de'), 'a-unit!');
    assert.equal(texts.word('common', 'experiment', 'de'), 'common!');
  });

  test('asks once for every namespace met in one pass', async () => {
    const units = ['unit-a', 'unit-b', 'unit-c', 'unit-d'];
    const fetched = mock.method(globalThis, 'fetch', async () => {
      return answer({ data: { i18nTranslations: [] } });
    });
    const texts = createTexts({ key: 'key', url: 'http://api.test' });

    units.forEach((unit) => {
      texts.word(unit, 'experiment');
    });

    assert.equal(fetched.mock.callCount(), 0);

    await new Promise(setImmediate);

    const names = asked(fetched.mock.calls).flat();

    units.forEach((unit) => {
      assert.equal(
        names.filter((name) => {
          return name === unit;
        }).length,
        1
      );
    });
  });

  test('keeps a namespace when a load that began before it was added answers last', async () => {
    const waiting: (() => void)[] = [];

    mock.method(globalThis, 'fetch', async (_, init) => {
      const { variables }: Asked = JSON.parse(String(init?.body));

      await new Promise<void>((resolve) => {
        waiting.push(resolve);
      });

      return answer({
        data: {
          i18nTranslations: variables.namespaces.map((namespace) => {
            return { field: 'experiment', namespace, value: `${namespace}!` };
          }),
        },
      });
    });
    const texts = createTexts({ key: 'key', url: 'http://api.test' });
    const early = texts.load('de');
    const asks = waiting.length;

    texts.word('a-unit', 'experiment', 'de');

    const late = texts.load('de');

    waiting.slice(asks).forEach((resolve) => {
      resolve();
    });
    await late;
    waiting.forEach((resolve) => {
      resolve();
    });
    await early;

    assert.equal(texts.word('a-unit', 'experiment', 'de'), 'a-unit!');
  });

  test('takes the first language the API names as the one it answered in', async () => {
    mock.method(globalThis, 'fetch', async () => {
      return new Response(JSON.stringify({ data: { i18nTranslations: [] } }), {
        headers: { 'content-language': 'ja, en-US' },
      });
    });
    const texts = createTexts({ key: 'key', url: 'http://api.test' });

    await texts.load('ja');

    assert.equal(texts.speaking('ja').language, 'ja');
  });

  test('keeps the last copy when the API refuses', async () => {
    mock.method(globalThis, 'fetch', async () => {
      return answer({ data: null, errors: [{ message: 'refused' }] });
    });
    const warned = mock.method(console, 'warn', () => {});
    const texts = createTexts({ key: 'key', url: 'http://api.test' });
    const before = texts.word('common', 'name');

    await texts.load('de');

    assert.ok(warned.mock.callCount() > 0);
    assert.equal(texts.word('common', 'name', 'de'), before);
  });

  test("writes again once a unit's words arrive, and says the page is complete", async () => {
    mock.method(globalThis, 'fetch', async (_, init) => {
      const { variables }: Asked = JSON.parse(String(init?.body));

      return new Response(
        JSON.stringify({
          data: {
            i18nTranslations: variables.namespaces.map((namespace) => {
              return { field: 'experiment', namespace, value: `${namespace}!` };
            }),
          },
        }),
        { headers: { 'content-language': 'en-US' } }
      );
    });

    const texts = createTexts({ key: 'key', url: 'http://api.test' });
    const { body, complete } = await texts.written('', ({ word }) => {
      return word('a-unit', 'experiment');
    });

    assert.equal(body, 'a-unit!');
    assert.ok(complete);
  });

  test("says a page is incomplete when a unit's words don't come", async () => {
    mock.method(globalThis, 'fetch', async () => {
      throw new Error('cold');
    });
    mock.method(console, 'warn', () => {});

    const texts = createTexts({ key: 'key', url: 'http://api.test' });
    const { body, complete } = await texts.written('', ({ word }) => {
      return word('a-unit', 'experiment') ?? 'home';
    });

    assert.equal(body, 'home');
    assert.ok(!complete);
  });

  test('waits for a language the API has not answered in yet', async () => {
    mock.method(globalThis, 'fetch', async () => {
      return new Response(
        JSON.stringify({
          data: {
            i18nTranslations: [
              { field: 'name', namespace: 'common', value: '名前' },
            ],
          },
        }),
        { headers: { 'content-language': 'ja' } }
      );
    });

    const texts = createTexts({ key: 'key', url: 'http://api.test' });
    const { body, complete } = await texts.written(
      'ja',
      ({ language, word }) => {
        return `${language} ${word('common', 'name')}`;
      }
    );

    assert.equal(body, 'ja 名前');
    assert.ok(complete);
  });

  test('writes English when a language does not come, and waits for it once', async () => {
    const fetched = mock.method(globalThis, 'fetch', async () => {
      throw new Error('cold');
    });
    mock.method(console, 'warn', () => {});

    const texts = createTexts({ key: 'key', url: 'http://api.test' });
    const english = texts.word('common', 'name');
    const write = ({ word }: { word: typeof texts.word }) => {
      return word('common', 'name');
    };
    const first = await texts.written('ja', write);
    const asks = fetched.mock.callCount();
    const second = await texts.written('ja', write);

    assert.equal(first.body, english);
    assert.ok(first.complete);
    assert.equal(second.body, english);
    assert.equal(fetched.mock.callCount(), asks);
  });

  test('asks again for a language that did not come, a minute later', async () => {
    mock.timers.enable({ apis: ['Date'], now: 1_000_000 });
    mock.method(console, 'warn', () => {});

    const down = { ja: true };

    mock.method(globalThis, 'fetch', async (_, init) => {
      const language = new Headers(init?.headers).get('accept-language');

      if (language && down.ja) {
        throw new Error('cold');
      }

      return new Response(JSON.stringify({ data: { i18nTranslations: [] } }), {
        headers: { 'content-language': language ?? 'en-US' },
      });
    });

    const texts = createTexts({ key: 'key', url: 'http://api.test' });

    await texts.written('ja', ({ word }) => {
      return word('common', 'name');
    });
    down.ja = false;
    mock.timers.tick(61_000);
    await texts.load();
    texts.word('common', 'name', 'ja');
    await new Promise((resolve) => {
      setImmediate(resolve);
    });

    assert.equal(texts.speaking('ja').language, 'ja');

    mock.timers.reset();
  });

  test("doesn't wait for a page that reads only this repo's words", async () => {
    const fetched = mock.method(globalThis, 'fetch', async () => {
      return new Promise<Response>(() => {});
    });

    const texts = createTexts({ key: 'key', url: 'http://api.test' });
    const { complete } = await texts.written('', ({ word }) => {
      return word('common', 'name');
    });

    assert.ok(complete);
    assert.ok(fetched.mock.callCount() > 0);
  });
});
