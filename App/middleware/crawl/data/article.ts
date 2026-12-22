import { ORIGIN, toCard } from '@/middleware/crawl/constants';
import type { Preview } from '@/middleware/crawl/previews';

import { AUTHOR } from './stated';

const article = ({ article, description, published, title, to }: Preview) => {
  return {
    '@type': article,
    author: AUTHOR,
    datePublished: published,
    description,
    headline: title,
    image: `${ORIGIN}${toCard(to)}`,
    mainEntityOfPage: `${ORIGIN}${to}`,
  };
};

export { article };
