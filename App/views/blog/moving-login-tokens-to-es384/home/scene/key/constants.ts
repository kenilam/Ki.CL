/** The ring you hold the key by, and the shaft that runs right from it. */
const RING = { radius: 0.5, tube: 0.17, x: -1.15 };
const SHAFT = { length: 2.1, radius: 0.14, x: 0.55 };

/** Where each tooth sits on the shaft, and how long it is in the old cut and the new one. */
const TEETH = [
  { from: 0.3, to: 0.52, x: 0.5 },
  { from: 0.5, to: 0.26, x: 0.76 },
  { from: 0.24, to: 0.6, x: 1.02 },
  { from: 0.44, to: 0.38, x: 1.28 },
] as const;

export { RING, SHAFT, TEETH };
