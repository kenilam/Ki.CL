import type { Outline } from '@/views/outline';

const OUTLINE: Outline<'html-in-canvas'> = [
  { is: 'h2', key: 'article.problem.title' },
  { is: 'p', key: 'article.problem.pixels' },
  { is: 'p', key: 'article.problem.layout' },
  { is: 'p', key: 'article.problem.proposal' },
  { is: 'h2', key: 'article.draw.title' },
  { is: 'p', key: 'article.draw.markup' },
  { is: 'p', key: 'article.draw.nothing' },
  { is: 'p', key: 'article.draw.paint' },
  { is: 'p', key: 'article.draw.change' },
  { is: 'h2', key: 'article.html.title' },
  { is: 'p', key: 'article.html.tree' },
  { is: 'p', key: 'article.html.place' },
  { is: 'p', key: 'article.html.tested' },
  { is: 'h2', key: 'article.webgl.title' },
  { is: 'p', key: 'article.webgl.texture' },
  { is: 'p', key: 'article.webgl.place' },
  { is: 'p', key: 'article.webgl.edges' },
  { is: 'p', key: 'article.webgl.ordinary' },
  { is: 'h2', key: 'article.particles.title' },
  { is: 'p', key: 'article.particles.example' },
  { is: 'p', key: 'article.particles.pixels' },
  { is: 'p', key: 'article.particles.stays' },
  { is: 'h2', key: 'article.support.title' },
  { is: 'p', key: 'article.support.browsers' },
  { is: 'p', key: 'article.support.fallback' },
  { is: 'h2', key: 'article.references.title' },
  { is: 'li', key: 'article.references.explainer' },
  { is: 'li', key: 'article.references.trial' },
];

export { OUTLINE };
