import type { Outline } from '@/views/outline';

const OUTLINE: Outline<'webgl-words'> = [
  { is: 'h2', key: 'article.title.title' },
  { is: 'p', key: 'article.title.story' },
  { is: 'p', key: 'article.title.pixels' },
  { is: 'p', key: 'article.title.copies' },
  { is: 'h2', key: 'article.canvas.title' },
  { is: 'p', key: 'article.canvas.proposal' },
  { is: 'p', key: 'article.canvas.layout' },
  { is: 'p', key: 'article.canvas.paint' },
  { is: 'p', key: 'article.canvas.geometry' },
  { is: 'h2', key: 'article.particles.title' },
  { is: 'p', key: 'article.particles.home' },
  { is: 'p', key: 'article.particles.gravity' },
  { is: 'p', key: 'article.particles.heading' },
  { is: 'h2', key: 'article.problems.title' },
  { is: 'p', key: 'article.problems.edges' },
  { is: 'p', key: 'article.problems.tiny' },
  { is: 'p', key: 'article.problems.late' },
  { is: 'h2', key: 'article.without.title' },
  { is: 'p', key: 'article.without.support' },
  { is: 'p', key: 'article.without.overlay' },
  { is: 'p', key: 'article.without.cost' },
  { is: 'h2', key: 'article.references.title' },
  { is: 'li', key: 'article.references.explainer' },
  { is: 'li', key: 'article.references.trial' },
  { is: 'li', key: 'article.references.portfolio' },
];

export { OUTLINE };
