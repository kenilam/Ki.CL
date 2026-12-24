import type { Outline } from '@/views/outline';

const TRANSLATING: Outline<'internationalisation'> = [
  { is: 'h2', key: 'article.translating.title' },
  { is: 'p', key: 'article.translating.job' },
  { is: 'p', key: 'article.translating.prompt' },
  { is: 'p', key: 'article.translating.tokens' },
  { is: 'li', key: 'article.translating.token_references' },
  { is: 'li', key: 'article.translating.token_code' },
  { is: 'li', key: 'article.translating.token_markdown' },
  { is: 'p', key: 'article.translating.checks' },
  { is: 'p', key: 'article.translating.review' },
  { is: 'p', key: 'article.translating.review_loop' },
  { is: 'p', key: 'article.translating.review_fixes' },
  { is: 'p', key: 'article.translating.review_test' },
  { is: 'p', key: 'article.translating.size' },
  { is: 'p', key: 'article.translating.plurals' },
  { is: 'p', key: 'article.translating.notes' },
  { is: 'p', key: 'article.translating.providers' },
];

export { TRANSLATING };
