const IDS = [
  'symptom',
  'cause',
  'reproduce',
  'cached',
  'wait',
  'unanswered',
  'left',
  'yours',
  'references',
] as const;

type Id = (typeof IDS)[number];

export { type Id };
