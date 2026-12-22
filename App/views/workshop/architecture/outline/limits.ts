import type { Outline } from '@/views/outline';

const LIMITS: Outline<'architecture'> = [
  { is: 'h2', key: 'article.limits.title' },
  { is: 'li', key: 'article.limits.required' },
  { is: 'li', key: 'article.limits.versions' },
  { is: 'li', key: 'article.limits.pinning' },
  { is: 'li', key: 'article.limits.types' },
  { is: 'li', key: 'article.limits.styles' },
];

export { LIMITS };
