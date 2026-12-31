const IDS = [
  'pipeline',
  'why',
  'events',
  'private',
  'reading',
  'limits',
  'references',
] as const;

type Id = (typeof IDS)[number];

export { type Id };
