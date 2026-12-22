const TIMEOUT_MS = 2000;

/** Ki.CL-i18n answers for at most this many namespaces in one question. */
const ASKED_AT_ONCE = 16;

const ENGLISH = 'en-US';

const QUERY =
  'query kicl_i18nTranslations($namespaces: [String!]!) { i18nTranslations(namespaces: $namespaces) { namespace field value } }';

type Row = { field: string; namespace: string; value: string };

type Source = { key: string; url: string };

const askOnce = async (
  { key, url }: Source,
  group: string[],
  accept: string
) => {
  const response = await fetch(url, {
    body: JSON.stringify({
      operationName: 'kicl_i18nTranslations',
      query: QUERY,
      variables: { namespaces: group },
    }),
    headers: {
      'Content-Type': 'application/json',
      'x-client-key': key,
      ...(accept ? { 'Accept-Language': accept } : {}),
    },
    method: 'POST',
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  const { data, errors } = (await response.json()) as {
    data?: { i18nTranslations: Row[] } | null;
    errors?: { message: string }[];
  };

  if (!data) {
    throw new Error(errors?.[0]?.message ?? `status ${response.status}`);
  }

  // The API lists English after the language asked for when some words fell back to it.
  const [language = ENGLISH] =
    response.headers.get('content-language')?.split(/,\s*/) ?? [];

  return { language, rows: data.i18nTranslations };
};

/** The namespaces' words in the language the API answers this `Accept-Language` in. */
const ask = async (source: Source, names: string[], accept: string) => {
  const groups = Array.from(
    { length: Math.ceil(names.length / ASKED_AT_ONCE) },
    (_, index) => {
      return names.slice(index * ASKED_AT_ONCE, (index + 1) * ASKED_AT_ONCE);
    }
  );
  const answers = await Promise.all(
    groups.map((group) => {
      return askOnce(source, group, accept);
    })
  );
  const [{ language }] = answers;

  return {
    language,
    rows: answers.flatMap(({ rows }) => {
      return rows;
    }),
  };
};

export { ENGLISH, ask, type Row, type Source };
