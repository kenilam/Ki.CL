const IDS = [
  'why',
  'quick',
  'name',
  'place',
  'fallback',
  'size',
  'beyond',
  'supports',
  'fits',
  'anchors',
  'keyboard',
  'browsers',
  'references',
] as const;

type Id = (typeof IDS)[number];

export { type Id };
