import { PATH as PORTFOLIO } from '@/views/portfolio/constants';
import { FILE } from '@/views/resume/constants';
import {
  EXPERIMENTS,
  PAGES,
  POSTS,
  ROUTES,
  TOPICS,
  type Post,
} from '@/views/routes';

const INDEXED: readonly (Pick<Post, 'to'> &
  Partial<Pick<Post, 'modified' | 'published'>>)[] = [
  { to: PAGES.home },
  ...ROUTES,
  ...EXPERIMENTS,
  ...TOPICS,
  { to: PAGES.blog },
  ...POSTS,
  { to: PAGES.resume },
  { to: FILE },
];

const PRIVATE = [PAGES.me, `${PAGES.resume}/`];

/** Pages that aren't indexed and still answer. */
const UNLISTED = [PAGES.me, `/${PORTFOLIO}`, '/index.html'];

/** Pages whose children are all in `INDEXED`, so any other path under one is no page. */
const CLOSED = [PAGES.blog, PAGES.experiments, PAGES.workshop];

export { CLOSED, INDEXED, PRIVATE, UNLISTED };
