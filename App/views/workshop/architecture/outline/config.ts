import type { Outline } from '@/views/outline';

const CONFIG: Outline<'architecture'> = [
  { is: 'h2', key: 'article.config.title' },
  { is: 'p', key: 'article.config.host_intro' },
  { is: 'p', key: 'article.config.host_note' },
  { is: 'p', key: 'article.config.design_intro' },
  { is: 'p', key: 'article.config.api_intro' },
  { is: 'p', key: 'article.config.remote_note' },
];

export { CONFIG };
