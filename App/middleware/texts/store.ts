import { ENGLISH, type ask } from './api';
import { seed, type Texts } from './seed';

type Answer = Awaited<ReturnType<typeof ask>>;

const toTexts = (rows: Answer['rows'], namespace: string): Texts => {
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

/** The words held per language, and the language each `Accept-Language` header was answered in. */
const createStore = () => {
  const english = { loadedAt: 0, words: seed() };
  const stores = new Map([[ENGLISH, english]]);
  const languages = new Map([['', ENGLISH]]);
  const unanswered = new Set<string>();

  const language = (accept = '') => {
    return languages.get(accept) ?? ENGLISH;
  };

  const hold = ({
    accept,
    language: answered,
    names,
    rows,
  }: Answer & { accept: string; names: string[] }) => {
    // Loads overlap while namespaces are still being added, so an answer only replaces what it asked for.
    const held = stores.get(answered)?.words ?? [];

    languages.set(accept, answered);
    unanswered.delete(accept);
    stores.set(answered, {
      loadedAt: Date.now(),
      words: new Map([
        ...held,
        ...names.map((namespace): [string, Texts] => {
          return [namespace, toTexts(rows, namespace)];
        }),
      ]),
    });
  };

  /** When the API last answered this header's language, or 0 while it is still this repo's English. */
  const loadedAt = (accept: string) => {
    const store = stores.get(languages.get(accept) ?? '');

    return store && store !== english ? store.loadedAt : 0;
  };

  /** A word in the language asked for, in English until the API has it, or undefined when neither does. */
  const read = (namespace: string, key: string, accept = '') => {
    return (
      stores.get(language(accept))?.words.get(namespace)?.[key] ??
      stores.get(ENGLISH)?.words.get(namespace)?.[key] ??
      english.words.get(namespace)?.[key]
    );
  };

  /** Whether a namespace's words are here at all, from this repo's English or from the API. */
  const holds = (namespace: string) => {
    return (
      Object.keys(stores.get(ENGLISH)?.words.get(namespace) ?? {}).length > 0
    );
  };

  /** Whether the API has answered this header, or was asked and didn't. */
  const knows = (accept: string) => {
    return languages.has(accept) || unanswered.has(accept);
  };

  /** A header the API didn't answer reads English, and isn't waited for, until a later load answers it. */
  const assume = (accept: string) => {
    unanswered.add(accept);
  };

  const forget = () => {
    languages.clear();
    languages.set('', ENGLISH);
    unanswered.clear();
  };

  return {
    assume,
    forget,
    hold,
    holds,
    knows,
    language,
    loadedAt,
    namespaces: english.words,
    read,
  };
};

export { createStore };
