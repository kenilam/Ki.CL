import { FILE } from '@/views/resume/constants';
import { EXPERIMENTS, PAGES, POSTS, ROUTES, TOPICS } from '@/views/routes';

const INDEXED = [
  PAGES.home,
  ...ROUTES.map(({ to }) => {
    return to;
  }),
  ...EXPERIMENTS.map(({ to }) => {
    return to;
  }),
  ...TOPICS.map(({ to }) => {
    return to;
  }),
  PAGES.blog,
  ...POSTS.map(({ to }) => {
    return to;
  }),
  PAGES.resume,
  FILE,
];

const PRIVATE = [PAGES.me, `${PAGES.resume}/`];

export { INDEXED, PRIVATE };
