const IDS = [
  'problem',
  'draw',
  'html',
  'webgl',
  'particles',
  'support',
  'references',
] as const;

type Id = (typeof IDS)[number];

export { type Id };
