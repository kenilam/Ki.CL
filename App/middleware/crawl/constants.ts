import type { Texts } from './previews';

const ORIGIN = 'https://ki-cl.com';

const PATHS = ['/llms.txt', '/robots.txt', '/sitemap.xml'] as const;

type Path = (typeof PATHS)[number];

const isPath = (path: string): path is Path => {
  return PATHS.some((each) => {
    return each === path;
  });
};

/** The size LinkedIn, X and Facebook show without cropping. */
const CARD = { height: 630, width: 1200 };

const CARD_PATH = /^\/og(\/[\w/-]+)?\.png$/;

/** A path as its page is addressed: `/about/` is `/about`. */
const toPage = (path: string) => {
  return path.replace(/\/+$/, '') || '/';
};

const toCard = (to: string) => {
  return `/og${to === '/' ? '' : to}.png`;
};

/** What a document is written from: whether the site is behind its gate, and the words the server holds. */
type Source = { gated: boolean; texts: Texts };

export {
  CARD,
  CARD_PATH,
  ORIGIN,
  PATHS,
  isPath,
  toCard,
  toPage,
  type Path,
  type Source,
};
