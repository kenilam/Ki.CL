import type { Outline } from '@/views/outline';

const DRAWING: Outline<'image-agent'> = [
  { is: 'h2', key: 'article.drawing.title' },
  { is: 'p', key: 'article.drawing.order' },
  { is: 'p', key: 'article.drawing.into_code' },
  { is: 'li', key: 'article.drawing.step_write' },
  { is: 'li', key: 'article.drawing.step_generate' },
  { is: 'li', key: 'article.drawing.step_review' },
  { is: 'li', key: 'article.drawing.step_rewrite' },
  { is: 'li', key: 'article.drawing.step_again' },
  { is: 'p', key: 'article.drawing.once' },
  { is: 'h3', key: 'article.drawing.title_prompt' },
  { is: 'p', key: 'article.drawing.prompt' },
  { is: 'p', key: 'article.drawing.positive' },
  { is: 'h3', key: 'article.drawing.title_review' },
  { is: 'p', key: 'article.drawing.review' },
  { is: 'p', key: 'article.drawing.pass' },
  { is: 'p', key: 'article.drawing.first_reviewer' },
  { is: 'p', key: 'article.drawing.no_reviewer' },
  { is: 'h3', key: 'article.drawing.title_storage' },
  { is: 'p', key: 'article.drawing.storage' },
  { is: 'p', key: 'article.drawing.cache' },
];

export { DRAWING };
