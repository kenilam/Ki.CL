import type { Outline } from '@/views/outline';

const READING: Outline<'kinetic-light'> = [
  { is: 'h2', key: 'article.reading.title' },
  { is: 'p', key: 'article.reading.intro' },
  { is: 'h3', key: 'article.reading.way_files' },
  { is: 'p', key: 'article.reading.how_files' },
  { is: 'h3', key: 'article.reading.way_sheet' },
  { is: 'p', key: 'article.reading.how_sheet' },
  { is: 'p', key: 'article.reading.steps' },
  { is: 'p', key: 'article.reading.readers' },
  { is: 'p', key: 'article.reading.bars' },
  { is: 'p', key: 'article.reading.done' },
  { is: 'p', key: 'article.reading.chords' },
  { is: 'p', key: 'article.reading.repair' },
  { is: 'p', key: 'article.reading.background' },
];

export { READING };
