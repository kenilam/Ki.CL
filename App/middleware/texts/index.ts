import fs from 'fs';

/**
 * The words this server writes itself: the shell's title and description, the
 * web manifest's name, the gate's page and its plain error bodies. They are in
 * the `server` namespace with the rest of the site's writing, read from the
 * API, and a page asks for them by `{{key}}`. A word from another namespace,
 * such as a unit's name in a link preview, is read the same way from the first
 * time it is asked for, since this repo doesn't hold it.
 *
 * A page is never held up for them. The copy in memory answers, refreshed in
 * the background, and until the API has answered once it is the file the
 * database was seeded from, or nothing for the other namespaces.
 */

const BACKEND_URL =
  process.env.KICL_BACKEND_URL ||
  process.env.KICL_HOST_URL ||
  'http://localhost:3100';

const TTL_MS = 60_000;
const TIMEOUT_MS = 2000;

const QUERY =
  'query kicl_i18nTranslations($namespaces: [String!]!) { i18nTranslations(namespaces: $namespaces) { namespace field value } }';

type Texts = Record<string, string>;

type Row = { field: string; namespace: string; value: string };

const toTexts = (rows: Row[], namespace: Row['namespace']): Texts => {
  return Object.fromEntries(
    rows
      .filter((row) => {
        return row.namespace === namespace;
      })
      .map(({ field, value }) => {
        return [field, value];
      })
  );
};

const seeded: Texts = JSON.parse(
  fs.readFileSync(
    new URL('../../locales/en-US/server.json', import.meta.url),
    'utf8'
  )
);

const HTML: Record<string, string> = {
  '"': '&quot;',
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
};

/** For text and for attribute values in double quotes. */
const escapeHtml = (text: string) => {
  return text.replace(/[&<>"]/g, (character) => {
    return HTML[character];
  });
};

/** For a value between the quotes of a JSON string. */
const escapeJson = (text: string) => {
  return JSON.stringify(text).slice(1, -1);
};

/**
 * @param token This server's identity for the API, where the API asks for
 * one. Vite's dev server has none and needs none.
 * @param headers Sent with every request, such as the client token a Ki.CL
 * deployment's gate wants from a dev server that borrows its units.
 */
const createTexts = ({
  headers = {},
  token = () => {
    return null;
  },
}: {
  headers?: Record<string, string>;
  token?: () => string | null;
} = {}) => {
  const namespaces = new Set(['server']);
  let texts = seeded;
  let words = new Map<string, Texts>();
  let loadedAt = 0;
  let loading = false;

  const load = async () => {
    loading = true;

    try {
      const identity = token();

      const response = await fetch(`${BACKEND_URL}/api`, {
        body: JSON.stringify({
          operationName: 'kicl_i18nTranslations',
          query: QUERY,
          variables: { namespaces: [...namespaces] },
        }),
        headers: {
          'Content-Type': 'application/json',
          ...headers,
          ...(identity && { Authorization: `Bearer ${identity}` }),
        },
        method: 'POST',
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });

      const { data } = (await response.json()) as {
        data?: { i18nTranslations: Row[] };
      };

      if (data) {
        words = new Map(
          [...namespaces].map((namespace) => {
            return [namespace, toTexts(data.i18nTranslations, namespace)];
          })
        );
        // Over the file, so a key the database lacks still has its words.
        texts = { ...seeded, ...words.get('server') };
      }
    } catch (error) {
      console.warn(
        'Texts: the API did not answer, so the last copy stands -',
        error instanceof Error ? error.message : String(error)
      );
    } finally {
      loadedAt = Date.now();
      loading = false;
    }
  };

  const refresh = () => {
    if (!loading && Date.now() - loadedAt > TTL_MS) {
      void load();
    }
  };

  const text = (key: string) => {
    refresh();

    return texts[key] ?? key;
  };

  /** A word from another namespace, or undefined until the API has answered with it. */
  const word = (namespace: string, key: string): string | undefined => {
    if (!namespaces.has(namespace)) {
      namespaces.add(namespace);
      loadedAt = 0;
    }

    refresh();

    return words.get(namespace)?.[key];
  };

  /** A page with each `{{key}}` replaced by its words, escaped for where they go. */
  const fill = (
    page: string,
    escape: (text: string) => string = escapeHtml
  ) => {
    return page.replace(/\{\{(\w+)\}\}/g, (_, key: string) => {
      return escape(text(key));
    });
  };

  return { fill, load, text, word };
};

export { createTexts, escapeJson };
export type ServerTexts = ReturnType<typeof createTexts>;
