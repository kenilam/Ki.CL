import type { Outline } from '@/views/outline';

const TERMS: Outline<'architecture'> = [
  { is: 'h2', key: 'article.terms.title' },
  { is: 'p', key: 'article.terms.intro' },
  { is: 'li', key: 'article.terms.host' },
  { is: 'li', key: 'article.terms.remote' },
  { is: 'li', key: 'article.terms.exposed' },
  { is: 'li', key: 'article.terms.entry' },
  { is: 'li', key: 'article.terms.manifest' },
  { is: 'li', key: 'article.terms.shared' },
  { is: 'li', key: 'article.terms.scope' },
  { is: 'li', key: 'article.terms.feature' },
];

export { TERMS };
