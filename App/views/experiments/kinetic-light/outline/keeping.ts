import type { Outline } from '@/views/outline';

const KEEPING: Outline<'kinetic-light'> = [
  { is: 'h2', key: 'title_privacy' },
  { is: 'p', key: 'article.keeping.intro' },
  { is: 'h3', key: 'kind_sheet' },
  { is: 'p', key: 'article.keeping.kept_sheet' },
  { is: 'h3', key: 'kind_file' },
  { is: 'p', key: 'article.keeping.kept_file' },
  { is: 'p', key: 'article.keeping.days' },
];

export { KEEPING };
