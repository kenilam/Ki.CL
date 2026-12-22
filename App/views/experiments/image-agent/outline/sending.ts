import type { Outline } from '@/views/outline';

const SENDING: Outline<'image-agent'> = [
  { is: 'h2', key: 'article.sending.title' },
  { is: 'p', key: 'article.sending.mutation' },
  { is: 'p', key: 'article.sending.subscription' },
  { is: 'h3', key: 'article.sending.title_separate' },
  { is: 'p', key: 'article.sending.one_turn' },
  { is: 'p', key: 'article.sending.same_write' },
  { is: 'p', key: 'article.sending.idle' },
  { is: 'p', key: 'article.sending.streams' },
  { is: 'h3', key: 'article.sending.title_pub_sub' },
  { is: 'p', key: 'article.sending.pub_sub' },
  { is: 'p', key: 'article.sending.broker' },
  { is: 'h3', key: 'article.sending.title_recovering' },
  { is: 'p', key: 'article.sending.restart' },
  { is: 'p', key: 'article.sending.handle' },
  { is: 'p', key: 'article.sending.marks_failed' },
  { is: 'p', key: 'article.sending.not_at_startup' },
];

export { SENDING };
