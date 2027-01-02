const IDS = [
  'pattern',
  'empty',
  'example',
  'reproduce',
  'headers',
  'wait',
  'failed',
  'yours',
  'references',
] as const;

type Id = (typeof IDS)[number];

export { type Id };
