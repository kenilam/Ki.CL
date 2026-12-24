const IDS = [
  'source',
  'model',
  'cost',
  'nightly',
  'review',
  'changed',
  'browser',
  'backend',
  'limits',
  'references',
] as const;

type Id = (typeof IDS)[number];

export { type Id };
