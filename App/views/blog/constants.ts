const PATH = 'blog';

const CLASS_NAME = 'kicl--views--blog';

/** Each one's name is `tag_<tag>` in `blog`. */
const TAGS = [
  'ai',
  'analytics',
  'caching',
  'css',
  'privacy',
  'react',
  'security',
  'seo',
  'translation',
  'vite',
  'web_standards',
  'webgl',
] as const;

type Tag = (typeof TAGS)[number];

export { CLASS_NAME, PATH, TAGS, type Tag };
