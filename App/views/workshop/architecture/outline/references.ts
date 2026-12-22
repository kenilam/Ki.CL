import type { Outline } from '@/views/outline';

const REFERENCES: Outline<'architecture'> = [
  { is: 'h2', key: 'article.references.title' },
  { is: 'li', key: 'article.references.docs' },
  { is: 'li', key: 'article.references.deep_dive' },
  { is: 'li', key: 'article.references.overview' },
  { is: 'li', key: 'article.references.video' },
  { is: 'li', key: 'article.references.code' },
];

export { REFERENCES };
