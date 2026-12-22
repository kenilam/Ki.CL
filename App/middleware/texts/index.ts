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
 * A page is never held up for them. The copy in memory answers, refreshed in
 * the background. Until the API has answered once it is this repo's English,
 * or nothing for a namespace another repo owns, and a language the API hasn't
 * answered in yet is English too.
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

  return { fill, load: loader.load, speaking, text, word };
};

export { createTexts, escape };
export type ServerTexts = ReturnType<typeof createTexts>;
