import type { Outline } from '@/views/outline';

const AVAILABILITY: Outline<'internationalisation'> = [
  { is: 'h2', key: 'article.availability.title' },
  { is: 'p', key: 'article.availability.complete' },
  { is: 'p', key: 'article.availability.run' },
  { is: 'p', key: 'article.availability.switcher' },
  { is: 'p', key: 'article.availability.adding' },
  { is: 'p', key: 'article.availability.new_strings' },
  { is: 'p', key: 'article.availability.new_strings_order' },
];

export { AVAILABILITY };
