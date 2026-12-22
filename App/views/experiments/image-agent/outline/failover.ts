import type { Outline } from '@/views/outline';

const FAILOVER: Outline<'image-agent'> = [
  { is: 'h2', key: 'article.failover.title' },
  { is: 'p', key: 'article.failover.chains_intro' },
  { is: 'li', key: 'article.failover.chain_pictures' },
  { is: 'li', key: 'article.failover.chain_text' },
  { is: 'li', key: 'article.failover.chain_reviews' },
  { is: 'p', key: 'article.failover.groq' },
  { is: 'h3', key: 'article.failover.title_timeouts' },
  { is: 'p', key: 'article.failover.timeouts_intro' },
  { is: 'li', key: 'article.failover.timeout_text' },
  { is: 'li', key: 'article.failover.timeout_review' },
  { is: 'li', key: 'article.failover.timeout_images' },
  { is: 'p', key: 'article.failover.timeouts' },
  { is: 'p', key: 'article.failover.retries' },
  { is: 'h3', key: 'article.failover.title_quota' },
  { is: 'p', key: 'article.failover.alike' },
  { is: 'p', key: 'article.failover.quota' },
  { is: 'p', key: 'article.failover.before_split' },
  { is: 'h3', key: 'article.failover.title_everything' },
  { is: 'p', key: 'article.failover.everything' },
  { is: 'p', key: 'article.failover.refill' },
  { is: 'p', key: 'article.failover.first_version' },
];

export { FAILOVER };
