import type { Outline } from '@/views/outline';

const WHY: Outline<'architecture'> = [
  { is: 'h2', key: 'article.why.title' },
  { is: 'p', key: 'article.why.rule' },
  { is: 'p', key: 'article.why.intro' },
  { is: 'li', key: 'article.why.own' },
  { is: 'li', key: 'article.why.entry' },
  { is: 'li', key: 'article.why.neutral' },
];

export { WHY };
