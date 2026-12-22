import type { Outline } from '@/views/outline';

const SERVING: Outline<'internationalisation'> = [
  { is: 'h2', key: 'article.serving.title' },
  { is: 'p', key: 'article.serving.once' },
  { is: 'p', key: 'article.serving.backend' },
  { is: 'p', key: 'article.serving.query' },
  { is: 'p', key: 'article.serving.header_only' },
];

export { SERVING };
