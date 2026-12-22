import type { Source } from './api';
import * as escape from './escape';
import { createLoader } from './loader';
import { createStore } from './store';

/**
 * The words this server writes itself: the shell's title and description, the
 * web manifest's name, the gate's page and its plain error bodies, and each
 * page's own words for a reader that gets it without its script. They are read
 * from the API, in the language a visitor asks for, and a page asks for the
 * `server` namespace's by `{{key}}`.
 *
 * The copy in memory answers, refreshed in the background. Until the API has
 * answered once it is this repo's English, or nothing for a unit's namespace,
 * which another repo owns, and a language the API hasn't answered in yet is
 * English too. `written` is how a page that reads a unit's words waits for
 * them.
 */
const createTexts = (source: Source) => {
  const store = createStore();
  const loader = createLoader(source, store);

  const word = (namespace: string, key: string, accept = '') => {
    loader.want(namespace);
    loader.refresh(accept);

    return store.read(namespace, key, accept);
  };

  const text = (key: string) => {
    return word('server', key) ?? key;
  };

  /** A page with each `{{key}}` replaced by its words, escaped for where they go. */
  const fill = (
    page: string,
    escaped: (text: string) => string = escape.html
  ) => {
    return page.replace(/\{\{(\w+)\}\}/g, (_, key: string) => {
      return escaped(text(key));
    });
  };

  /** The words as one visitor reads them, from the `Accept-Language` header they sent. */
  const speaking = (header = '') => {
    const accept = header.toLowerCase();

    return {
      language: store.language(accept),
      word: (namespace: string, key: string) => {
        return word(namespace, key, accept);
      },
    };
  };

  type Reader = ReturnType<typeof speaking>;

  const attempt = async <Body>(
    header: string | undefined,
    write: (reader: Reader) => Body | Promise<Body>
  ) => {
    const reader = speaking(header);
    const read = new Set<string>();
    const body = await write({
      ...reader,
      word: (namespace, key) => {
        read.add(namespace);

        return reader.word(namespace, key);
      },
    });

    return { body, complete: [...read].every(store.holds) };
  };

  /**
   * What `write` makes of the words as one visitor reads them. When it read a
   * namespace the server doesn't hold, this waits for the API and writes
   * again, and `complete` is false when the words still aren't there.
   */
  const written = async <Body>(
    header: string | undefined,
    write: (reader: Reader) => Body | Promise<Body>
  ) => {
    const first = await attempt(header, write);

    if (first.complete) {
      return first;
    }

    await loader.settle();

    return attempt(header, write);
  };

  return { fill, load: loader.load, speaking, text, word, written };
};

export { createTexts, escape };
export type ServerTexts = ReturnType<typeof createTexts>;
