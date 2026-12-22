import type { Outline } from '@/views/outline';

const WORTH: Outline<'architecture'> = [
  { is: 'h2', key: 'article.worth.title' },
  { is: 'p', key: 'article.worth.problem' },
  { is: 'p', key: 'article.worth.this_site' },
  { is: 'p', key: 'article.worth.reason' },
  { is: 'p', key: 'article.worth.table' },
  { is: 'li', key: 'article.worth.team_solo' },
  { is: 'li', key: 'article.worth.fit_solo' },
  { is: 'li', key: 'article.worth.team_small' },
  { is: 'li', key: 'article.worth.fit_small' },
  { is: 'li', key: 'article.worth.team_large' },
  { is: 'li', key: 'article.worth.fit_large' },
  { is: 'li', key: 'article.worth.team_shared' },
  { is: 'li', key: 'article.worth.fit_shared' },
  { is: 'p', key: 'article.worth.size' },
  { is: 'p', key: 'article.worth.keep' },
];

export { WORTH };
