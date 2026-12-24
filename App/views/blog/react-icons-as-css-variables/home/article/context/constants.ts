const IDS = [
  'nowhere',
  'mask',
  'page',
  'build',
  'lost',
  'fits',
  'references',
] as const;

type Id = (typeof IDS)[number];

export { type Id };
