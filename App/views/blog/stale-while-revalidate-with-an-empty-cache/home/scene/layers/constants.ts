/** One layer of the cache, a short cylinder with its edges rounded by `corner`. */
const DISC = { corner: 0.08, height: 0.52, radius: 0.94 };

/** Where each layer stands, and how much later than the first it fills. */
const LAYERS = [
  { late: 1.4, y: 0.62 },
  { late: 0.7, y: 0 },
  { late: 0, y: -0.62 },
] as const;

/** How far the stack leans forward, so it shows its top. */
const LEAN = 0.3;

export { DISC, LAYERS, LEAN };
