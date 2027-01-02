const IDS = [
  'pattern',
  'empty',
  'example',
  'reproduce',
  'kept',
  'wait',
  'missed',
  'yours',
  'references',
] as const;

type Id = (typeof IDS)[number];

export { type Id };
