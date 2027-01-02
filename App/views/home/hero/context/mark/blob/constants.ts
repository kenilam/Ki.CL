// Flow
import type { Air, Body } from '@/flow';

/** Cells each way. They are as large on the page as the experiments' own, so the rods are too. */
const ACROSS = 40;

const DEPTH = 32;

/** How far the body reaches from its middle, in cells. */
const REACH = 9;

/** Cells across the part it is always drawn back to. */
const HELD = 13;

const BODY: Body = {
  amount: REACH ** 3 * 1.8,
  // About as fine as a strong graphics card draws the experiments' body.
  finest: 4,
  grid: [ACROSS, ACROSS, DEPTH],
  toStart: () => {
    return [ACROSS, ACROSS, DEPTH].map((size) => {
      return size / 2 + (Math.random() - 0.5) * REACH * 1.6;
    });
  },
};

/** Held together in the middle. */
const FOCUS: Air['focus'] = {
  side: { height: HELD, width: HELD, x: 0, y: 0 },
  stir: 0,
};

export { BODY, FOCUS };
