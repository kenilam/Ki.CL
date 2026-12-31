/** How many rows of each kind the live site's table held on 2026-12-31, in thousands. */
const ROWS = {
  pageview: 5.5,
  click: 5,
  scroll: 6.4,
  duration: 6.2,
  timing: 2.4,
  read: 1.7,
} as const;

type Name = keyof typeof ROWS;

const NAMES = [
  'pageview',
  'click',
  'scroll',
  'duration',
  'timing',
  'read',
] as const satisfies readonly Name[];

const BAR = { gap: 0.14, height: 0.36, radius: 0.09, width: 0.36 };

/** The same in both themes: grey bars on a white hexagon. The hexagon gives off some light of its own, since it's turned away from the lamp and would look grey. */
const COLOURS = { glow: '#55555a', ink: '#a3a3aa', paper: '#ffffff' };

/** A regular hexagon, `radius` from its middle to a corner. Its face is at 0, where the bars stand. */
const HEXAGON = { bevel: 0.06, corner: 0.34, depth: 0.4, radius: 2.3 };

/** The glass's `radius` and `bulge`, its frame's `depth` and `outer` radius, and the `height` it moves at over the hexagon. */
const LENS = {
  bulge: 0.08,
  depth: 0.3,
  height: 4.2,
  outer: 0.74,
  radius: 0.65,
};

export { BAR, COLOURS, HEXAGON, LENS, NAMES, ROWS, type Name };
