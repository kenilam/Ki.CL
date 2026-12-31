const SHEET = { depth: 0.14, height: 3, radius: 0.3, width: 2.6 };

const FRONT = SHEET.depth / 2 + 0.05;

const BOX = { depth: 0.08, height: 0.4, radius: 0.1, width: 0.4 };

const LINE = { depth: 0.04, height: 0.14, radius: 0.07 };

const START = -0.85;

/** Each row by its height on the sheet, with the second its box is ticked. */
const ROWS = [
  { ticked: 0.8, width: 1.1, y: 0.2 },
  { ticked: 1.5, width: 0.8, y: -0.4 },
  { ticked: 2.2, width: 1.25, y: -1 },
];

export { BOX, FRONT, LINE, ROWS, SHEET, START };
