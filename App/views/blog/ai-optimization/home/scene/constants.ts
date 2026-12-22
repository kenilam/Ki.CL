const SHEET = { depth: 0.14, height: 3, radius: 0.24, width: 2.2 };

const ROW = { depth: 0.04, height: 0.16, radius: 0.08 };

const EDGE = -SHEET.width / 2 + 0.3;

const FRONT = SHEET.depth / 2 + 0.03;

/** One page's words, and where each line sits on a person's copy and on a program's. */
const WORDS = [
  { person: 1.1, program: 1.1, width: 1.1 },
  { person: -0.3, program: 0.7, width: 1.6 },
  { person: -0.65, program: 0.35, width: 1.3 },
  { person: -1, program: 0, width: 1.45 },
];

export { EDGE, FRONT, ROW, SHEET, WORDS };
