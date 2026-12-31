const IDS = [
  'knows',
  'read',
  'address',
  'tick',
  'check',
  'kept',
  'references',
] as const;

type Id = (typeof IDS)[number];

export { type Id };
