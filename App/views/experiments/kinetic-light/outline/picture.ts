import type { Outline } from '@/views/outline';

const PICTURE: Outline<'kinetic-light'> = [
  { is: 'h2', key: 'article.picture.title' },
  { is: 'p', key: 'article.picture.source' },
  { is: 'h3', key: 'kind_musicxml' },
  { is: 'p', key: 'article.picture.from_musicxml' },
  { is: 'h3', key: 'kind_midi' },
  { is: 'p', key: 'article.picture.from_midi' },
  { is: 'h3', key: 'kind_sheet' },
  { is: 'p', key: 'article.picture.from_sheet' },
  { is: 'p', key: 'article.picture.engrave' },
  { is: 'p', key: 'article.picture.floor' },
  { is: 'p', key: 'article.picture.line' },
  { is: 'p', key: 'article.picture.balls' },
  { is: 'p', key: 'article.picture.clock' },
  { is: 'p', key: 'article.picture.camera' },
  { is: 'p', key: 'article.picture.loop' },
];

export { PICTURE };
