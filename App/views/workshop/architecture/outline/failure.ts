import type { Outline } from '@/views/outline';

const FAILURE: Outline<'architecture'> = [
  { is: 'h2', key: 'article.failure.title' },
  { is: 'p', key: 'article.failure.required' },
  { is: 'p', key: 'article.failure.optional' },
  { is: 'p', key: 'article.failure.release' },
  { is: 'li', key: 'article.failure.order_new' },
  { is: 'li', key: 'article.failure.order_removal' },
  { is: 'p', key: 'article.failure.public' },
];

export { FAILURE };
