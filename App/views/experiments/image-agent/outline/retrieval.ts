import type { Outline } from '@/views/outline';

const RETRIEVAL: Outline<'image-agent'> = [
  { is: 'h2', key: 'article.retrieval.title' },
  { is: 'p', key: 'article.retrieval.assumed' },
  { is: 'p', key: 'article.retrieval.source' },
  { is: 'p', key: 'article.retrieval.plain_text' },
  { is: 'p', key: 'article.retrieval.brief' },
  { is: 'p', key: 'article.retrieval.rewind' },
  { is: 'h3', key: 'article.retrieval.title_similar' },
  { is: 'p', key: 'article.retrieval.similar' },
  { is: 'p', key: 'article.retrieval.cheap' },
  { is: 'p', key: 'article.retrieval.moved' },
  { is: 'p', key: 'article.retrieval.vector_store' },
];

export { RETRIEVAL };
