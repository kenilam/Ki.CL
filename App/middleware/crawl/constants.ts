import type { ServerTexts } from '@/middleware/texts';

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

/** The words as one reader gets them. Without a language they are English. */
type Texts = Pick<ReturnType<ServerTexts['speaking']>, 'word'> &
  Partial<Pick<ReturnType<ServerTexts['speaking']>, 'language'>>;

/** A page's Markdown twin: `/about.md`, and `/index.md` for the home page. */
const TWIN = /^(\/.+)\.md$/;

const toTwin = (to: string) => {
  return `${to === '/' ? '/index' : to}.md`;
};

/** What a document is written from: whether the site is behind its gate, and the words the server holds. */
type Source = { gated: boolean; texts: Texts };

export {
  CARD,
  CARD_PATH,
  ORIGIN,
  PATHS,
  TWIN,
  isPath,
  toCard,
  toPage,
  toTwin,
  type Path,
  type Source,
  type Texts,
};
