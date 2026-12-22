import type { Outline } from '@/views/outline';

const TYPES: Outline<'architecture'> = [
  { is: 'h2', key: 'article.types.title' },
  { is: 'p', key: 'article.types.publish' },
  { is: 'p', key: 'article.types.download' },
  { is: 'p', key: 'article.types.self' },
  { is: 'p', key: 'article.types.codegen' },
];

export { TYPES };
