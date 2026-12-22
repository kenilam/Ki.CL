import type { Outline } from '@/views/outline';

const LOAD: Outline<'architecture'> = [
  { is: 'h2', key: 'article.load.title' },
  { is: 'p', key: 'article.load.intro' },
  { is: 'li', key: 'article.load.step_html' },
  { is: 'li', key: 'article.load.step_runtime' },
  { is: 'li', key: 'article.load.step_remotes' },
  { is: 'li', key: 'article.load.step_shared' },
  { is: 'li', key: 'article.load.step_render' },
  { is: 'li', key: 'article.load.step_feature' },
];

export { LOAD };
