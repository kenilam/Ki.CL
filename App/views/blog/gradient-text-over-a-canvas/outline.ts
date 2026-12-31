import type { Outline } from '@/views/outline';

const OUTLINE: Outline<'gradient-text'> = [
  { is: 'h2', key: 'article.problem.title' },
  { is: 'p', key: 'article.problem.where' },
  { is: 'p', key: 'article.problem.box' },
  { is: 'h2', key: 'article.clip.title' },
  { is: 'p', key: 'article.clip.usual' },
  { is: 'p', key: 'article.clip.image' },
  { is: 'p', key: 'article.clip.svg' },
  { is: 'h2', key: 'article.group.title' },
  { is: 'p', key: 'article.group.box' },
  { is: 'p', key: 'article.group.isolate' },
  { is: 'h2', key: 'article.blend.title' },
  { is: 'p', key: 'article.blend.page' },
  { is: 'p', key: 'article.blend.lighten' },
  { is: 'p', key: 'article.blend.try' },
  { is: 'h2', key: 'article.wrapper.title' },
  { is: 'p', key: 'article.wrapper.nothing' },
  { is: 'p', key: 'article.wrapper.has' },
  { is: 'p', key: 'article.wrapper.other' },
  { is: 'h2', key: 'article.limits.title' },
  { is: 'p', key: 'article.limits.pale' },
  { is: 'p', key: 'article.limits.plain' },
  { is: 'p', key: 'article.limits.tested' },
  { is: 'h2', key: 'article.references.title' },
  { is: 'li', key: 'article.references.clip' },
  { is: 'li', key: 'article.references.blend' },
  { is: 'li', key: 'article.references.compositing' },
  { is: 'li', key: 'article.references.stacking' },
  { is: 'li', key: 'article.references.has' },
];

export { OUTLINE };
