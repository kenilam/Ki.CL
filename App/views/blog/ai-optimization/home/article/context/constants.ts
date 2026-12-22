const IDS = [
  'readers',
  'got',
  'why',
  'ruled',
  'writes',
  'apart',
  'wrong',
  'tab',
  'changed',
  'references',
] as const;

type Id = (typeof IDS)[number];

export { type Id };
