import { ORIGIN, toCard } from '@/middleware/crawl/constants';
import type { Preview } from '@/middleware/crawl/previews';

import { AUTHOR } from './stated';

const article = ({
  article,
  description,
  keywords,
  modified,
  published,
  title,
  to,
}: Preview) => {
  return {
    '@type': article,
    author: AUTHOR,
    dateModified: modified ?? published,
    datePublished: published,
    description,
    headline: title,
    keywords,
    image: `${ORIGIN}${toCard(to)}`,
    mainEntityOfPage: `${ORIGIN}${to}`,
  };
};

export { article };
