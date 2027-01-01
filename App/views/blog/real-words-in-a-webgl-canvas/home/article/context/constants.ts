const IDS = [
  'title',
  'canvas',
  'particles',
  'problems',
  'without',
  'references',
] as const;

type Id = (typeof IDS)[number];

export { type Id };
