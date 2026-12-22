const SHEET = { depth: 0.14, height: 3, radius: 0.24, width: 2.2 };

const ROW = { depth: 0.04, height: 0.16, radius: 0.08 };

const EDGE = -SHEET.width / 2 + 0.3;

const FRONT = SHEET.depth / 2 + 0.03;

const WORDS = [
  { width: 1.1, y: 1.1 },
  { width: 1.6, y: -0.3 },
  { width: 1.3, y: -0.65 },
  { width: 1.45, y: -1 },
];

/** Where the scan line starts and ends, just past the sheet's edges. */
const SCAN = { from: SHEET.height / 2 - 0.1, to: -SHEET.height / 2 + 0.1 };

export { EDGE, FRONT, ROW, SCAN, SHEET, WORDS };
