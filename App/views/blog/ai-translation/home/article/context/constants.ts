const IDS = [
  'source',
  'model',
  'cost',
  'nightly',
  'review',
  'browser',
  'backend',
  'limits',
  'references',
] as const;

type Id = (typeof IDS)[number];

export { type Id };
