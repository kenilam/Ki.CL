import type { Outline } from '@/views/outline';

const BUILD: Outline<'architecture'> = [
  { is: 'h2', key: 'article.build.title' },
  { is: 'p', key: 'article.build.intro' },
  { is: 'li', key: 'article.build.file_entry' },
  { is: 'li', key: 'article.build.file_manifest' },
  { is: 'li', key: 'article.build.file_stats' },
  { is: 'li', key: 'article.build.file_assets' },
  { is: 'li', key: 'article.build.file_types' },
  { is: 'p', key: 'article.build.compressed' },
  { is: 'p', key: 'article.build.entry_intro' },
  { is: 'p', key: 'article.build.entry_explain' },
];

export { BUILD };
