import { PAGES } from '@/views/routes';

import { ORIGIN } from '@/middleware/crawl/constants';
import type { Texts } from '@/middleware/crawl/constants';
import { previews, type Preview } from '@/middleware/crawl/previews';
import * as Words from '@/middleware/crawl/words';

/** Home, then each page above this one that has an address of its own, then this one. */
const breadcrumbs = ({ to }: Pick<Preview, 'to'>, texts: Texts) => {
  const pages = previews(texts).filter((page) => {
    return page.to !== PAGES.home && `${to}/`.startsWith(`${page.to}/`);
  });

  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { title: Words.COMMON.home, to: PAGES.home },
      ...pages.toReversed(),
    ].map(({ title, to }, index) => {
      return {
        '@type': 'ListItem',
        item: `${ORIGIN}${to}`,
        name: title,
        position: index + 1,
      };
    }),
  };
};

export { breadcrumbs };
