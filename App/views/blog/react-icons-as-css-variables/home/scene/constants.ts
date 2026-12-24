const PLATE = { depth: 0.18, height: 2.6, radius: 0.5, width: 2.6 };

const COLOR = { depth: 0.08, height: 2, radius: 0.3, width: 2 };

/** Half the thickness of the tick's line, and its corners from start to end. */
const TICK = {
  corners: { bend: [-0.25, -0.5], end: [0.75, 0.5], start: [-0.75, 0] },
  half: 0.13,
} as const;

export { COLOR, PLATE, TICK };
