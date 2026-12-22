import type { Outline } from '@/views/outline';

const WHY: Outline<'internationalisation'> = [
  { is: 'h2', key: 'article.why.title' },
  { is: 'p', key: 'article.why.rule' },
  { is: 'p', key: 'article.why.intro' },
  { is: 'li', key: 'article.why.source' },
  { is: 'li', key: 'article.why.backend' },
  { is: 'li', key: 'article.why.platform' },
  { is: 'li', key: 'article.why.complete' },
  { is: 'li', key: 'article.why.no_code' },
];

export { WHY };
