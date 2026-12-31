const IDS = [
  'problem',
  'clip',
  'group',
  'blend',
  'wrapper',
  'limits',
  'references',
] as const;

type Id = (typeof IDS)[number];

export { type Id };
