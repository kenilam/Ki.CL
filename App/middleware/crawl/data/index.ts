import { PAGES } from '@/views/routes';

import type { Texts } from '@/middleware/crawl/constants';
import type { Preview } from '@/middleware/crawl/previews';

import { article } from './article';
import { breadcrumbs } from './breadcrumbs';
import { STATED } from './stated';

/** What a page states about itself in schema.org terms, as JSON-LD. */
const data = (page: Preview, texts: Texts) => {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...(STATED.get(page.to) ?? []),
      ...(page.article ? [article(page)] : []),
      ...(page.to === PAGES.home ? [] : [breadcrumbs(page, texts)]),
    ],
  };
};

export { data };
