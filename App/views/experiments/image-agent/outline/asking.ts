import type { Outline } from '@/views/outline';

const ASKING: Outline<'image-agent'> = [
  { is: 'h2', key: 'article.asking.title' },
  { is: 'p', key: 'article.asking.enough' },
  { is: 'p', key: 'article.asking.needs' },
  { is: 'p', key: 'article.asking.answers' },
  { is: 'p', key: 'article.asking.cap' },
  { is: 'p', key: 'article.asking.brief' },
  { is: 'p', key: 'article.asking.pipeline' },
];

export { ASKING };
