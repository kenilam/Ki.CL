/** One layer of the cache, a short cylinder with its edges rounded by `corner`. */
const DISC = { corner: 0.08, height: 0.52, radius: 0.94 };

/** The place each layer starts a round in, counted from the bottom. */
const PLACES = [0, 1, 2] as const;

/** How far apart two layers stand. */
const STEP = 0.62;

/** How far the stack leans forward, so it shows its top. */
const LEAN = 0.3;

export { DISC, LEAN, PLACES, STEP };
