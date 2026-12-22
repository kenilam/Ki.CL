import type { Outline } from '@/views/outline';

const CASCADE: Outline<'architecture'> = [
  { is: 'h2', key: 'article.cascade.title' },
  { is: 'p', key: 'article.cascade.shared' },
  { is: 'p', key: 'article.cascade.layers' },
  { is: 'p', key: 'article.cascade.layers_list' },
  { is: 'p', key: 'article.cascade.order' },
  { is: 'p', key: 'article.cascade.match' },
];

export { CASCADE };
