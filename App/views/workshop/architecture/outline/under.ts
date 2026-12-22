import type { Outline } from '@/views/outline';

const UNDER: Outline<'architecture'> = [
  { is: 'h2', key: 'article.under.title' },
  { is: 'p', key: 'article.under.rewrite' },
  { is: 'p', key: 'article.under.boot' },
  { is: 'p', key: 'article.under.state_intro' },
  { is: 'p', key: 'article.under.state_explain' },
  { is: 'p', key: 'article.under.version' },
];

export { UNDER };
