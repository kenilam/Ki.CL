/** One card, and how far apart their middles stand. */
const CARD = { depth: 0.12, height: 1.7, radius: 0.14, width: 0.94 };

/** Where each card stands. The first one turns over last. */
const CARDS = [
  { late: 1.8, x: -1.18 },
  { late: 0, x: 0 },
  { late: 0.2, x: 1.18 },
] as const;

/** The lines of writing on a card, from the top. */
const LINES = [
  { width: 0.62, y: 0.48 },
  { width: 0.48, y: 0.2 },
  { width: 0.58, y: -0.08 },
  { width: 0.34, y: -0.36 },
] as const;

export { CARD, CARDS, LINES };
