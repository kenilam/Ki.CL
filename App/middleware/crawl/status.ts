import { toPage } from './constants';
import { CLOSED, INDEXED, UNLISTED } from './pages';

const KNOWN = [
  ...INDEXED.map(({ to }) => {
    return to;
  }),
  ...UNLISTED,
].sort((a, b) => {
  return b.length - a.length;
});

type Answer = { status: 200 | 404 } | { status: 302; to: string };

/**
 * How the server answers a path, as the client routes it: an unknown path goes
 * to its parent, and the root shows the 404. A path under a page that isn't
 * closed is that page's own to route, so it is sent.
 */
const status = (path: string): Answer => {
  const page = toPage(path);

  const parent = KNOWN.find((to) => {
    return page === to || page.startsWith(`${to === '/' ? '' : to}/`);
  });

  if (!parent || (parent === '/' && page !== '/')) {
    return { status: 404 };
  }

  if (parent !== page && CLOSED.includes(parent)) {
    return { status: 302, to: parent };
  }

  return { status: 200 };
};

export { status };
