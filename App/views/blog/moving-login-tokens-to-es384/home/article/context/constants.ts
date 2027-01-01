const IDS = [
  'checked',
  'signed',
  'replaced',
  'choice',
  'downsides',
  'changing',
  'shared',
  'existing',
  'yours',
  'references',
] as const;

type Id = (typeof IDS)[number];

export { type Id };
