import type { Outline } from '@/views/outline';

const ORIGIN: Outline<'architecture'> = [
  { is: 'h2', key: 'article.origin.title' },
  { is: 'p', key: 'article.origin.goal' },
  { is: 'p', key: 'article.origin.browser' },
  { is: 'p', key: 'article.origin.decision' },
  { is: 'p', key: 'article.origin.control' },
  { is: 'li', key: 'article.origin.reason_paths' },
  { is: 'li', key: 'article.origin.reason_private' },
  { is: 'li', key: 'article.origin.reason_gate' },
  { is: 'p', key: 'article.origin.effect_origin' },
  { is: 'p', key: 'article.origin.effect_move' },
  { is: 'p', key: 'article.origin.production' },
];

export { ORIGIN };
