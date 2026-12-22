import type { Outline } from '@/views/outline';

const NEGOTIATION: Outline<'internationalisation'> = [
  { is: 'h2', key: 'article.negotiation.title' },
  { is: 'p', key: 'article.negotiation.header_intro' },
  { is: 'p', key: 'article.negotiation.header' },
  { is: 'p', key: 'article.negotiation.entries' },
  { is: 'p', key: 'article.negotiation.list' },
  { is: 'p', key: 'article.negotiation.matching' },
  { is: 'li', key: 'article.negotiation.match_script' },
  { is: 'li', key: 'article.negotiation.match_region' },
  { is: 'li', key: 'article.negotiation.match_exact' },
  { is: 'p', key: 'article.negotiation.complete' },
  { is: 'p', key: 'article.negotiation.note' },
];

export { NEGOTIATION };
