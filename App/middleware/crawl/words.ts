import ABOUT from '@/locales/en-US/about.json';
import BLOG from '@/locales/en-US/blog.json';
import COMMON from '@/locales/en-US/common.json';
import HOME from '@/locales/en-US/home.json';
import PORTFOLIO from '@/locales/en-US/portfolio.json';
import RESUME from '@/locales/en-US/resume.json';
import SERVER from '@/locales/en-US/server.json';
import WORKSHOP from '@/locales/en-US/workshop.json';

import type { Texts } from './constants';

const BUNDLED = {
  about: ABOUT,
  blog: BLOG,
  common: COMMON,
  home: HOME,
  portfolio: PORTFOLIO,
  resume: RESUME,
  server: SERVER,
  workshop: WORKSHOP,
};

type Bundled = typeof BUNDLED;

/** A word in the reader's language, and this repo's English until the API has answered. */
const read = <N extends keyof Bundled>(
  texts: Texts,
  namespace: N,
  key: keyof Bundled[N] & string
) => {
  return texts.word(namespace, key) ?? (BUNDLED[namespace][key] as string);
};

const UNLOADED: Texts = {
  word: () => {
    return undefined;
  },
};

const REFERENCE = /\$t\((?:([\w-]+):)?([\w.]+)\)/g;

/** How deep one string may refer to another, which refers to a third. */
const DEPTH = 3;

/** A string with the words it refers to, `$t(namespace:key)` or `$t(key)` in its own namespace, and the owner's name. */
const fill = (
  text: string,
  texts = UNLOADED,
  namespace = 'common',
  depth = DEPTH
): string => {
  const filled = text
    .replace(REFERENCE, (match, other, key) => {
      const from: string = other ?? namespace;

      return (
        texts.word(from, key) ??
        (from === 'common' ? COMMON[key as keyof typeof COMMON] : match)
      );
    })
    .replace(/\{\{name\}\}/g, read(texts, 'common', 'name'));

  return filled === text || depth === 0
    ? filled
    : fill(filled, texts, namespace, depth - 1);
};

export { ABOUT, BLOG, COMMON, HOME, RESUME, SERVER, WORKSHOP, fill, read };
