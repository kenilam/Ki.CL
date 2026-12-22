import type { Outline } from '@/views/outline';

const LIMITS: Outline<'image-agent'> = [
  { is: 'h2', key: 'article.limits.title' },
  { is: 'p', key: 'article.limits.cost' },
  { is: 'p', key: 'article.limits.day' },
  { is: 'p', key: 'article.limits.checked' },
  { is: 'h3', key: 'article.limits.title_person' },
  { is: 'p', key: 'article.limits.session' },
  { is: 'p', key: 'article.limits.token' },
  { is: 'p', key: 'article.limits.turnstile' },
  { is: 'p', key: 'article.limits.network' },
  { is: 'p', key: 'article.limits.counts' },
  { is: 'p', key: 'article.limits.refused' },
  { is: 'p', key: 'article.limits.shared' },
];

export { LIMITS };
