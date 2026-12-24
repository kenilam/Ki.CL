const CARD = { depth: 0.14, height: 3, radius: 0.32, width: 2.4 };

const LINE = { depth: 0.06, height: 0.2, radius: 0.1 };

/** How wide each line of text is, and the edge it starts from: a long language, a short one and one read from the right. */
const CARDS = {
  long: { edge: -1, lines: [1.2, 1.7, 1.55, 1.7, 0.9] },
  right: { edge: 1, lines: [0.9, 1.6, 1.7, 1.3, 1.5] },
  short: { edge: -1, lines: [0.6, 1.2, 1, 1.25, 0.5] },
} as const;

type Name = keyof typeof CARDS;

const NAMES = ['long', 'short', 'right'] as const satisfies readonly Name[];

const INSET = 0.35;

export { CARD, CARDS, INSET, LINE, NAMES, type Name };
