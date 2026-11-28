/** The `main` landmark's id: the skip link targets it and route changes focus it. */
const MAIN_ID = 'main';

/** Any button opens the dialog by this id: `command='show-modal'`. */
const CONTACT_ID = 'kicl--views--contact';

/** Any button opens the resume's entry dialog by this id: `command='show-modal'`. */
const RESUME_ENTRY_ID = 'kicl-resume-entry';

/** Any button opens the sign-out dialog by this id: `command='show-modal'`. */
const SIGN_OUT_ID = 'kicl--views--account--sign-out';

const CONTENT_DELAY = 240;

const OPENING = 'opening';

const GLYPHS = {
  apple: [
    '..###..',
    '.#...#.',
    '#..#..#',
    '#..##.#',
    '#..#..#',
    '.#...#.',
    '..###..',
  ],
  art_school: [
    '..###..',
    '.#...#.',
    '#.....#',
    '#..#..#',
    '#.....#',
    '.#...#.',
    '..###..',
  ],
  ebay: [
    '#.#.#.#',
    '#.#.#.#',
    '#######',
    '#.#.#.#',
    '#.#.#.#',
    '#.#.#.#',
    '.......',
  ],
  engineer: [
    '.......',
    '#......',
    '.#.....',
    '..#....',
    '.#.....',
    '#...###',
    '.......',
  ],
  indeed: [
    '..###..',
    '..###..',
    '.......',
    '..#.#..',
    '..#.#..',
    '..#.#..',
    '..###..',
  ],
  mentoring: [
    '.#####.',
    '#.....#',
    '#.###.#',
    '#.....#',
    '.##.##.',
    '..##...',
    '.#.....',
  ],
  opening: [
    '#..#..#',
    '.#.#.#.',
    '..###..',
    '#######',
    '..###..',
    '.#.#.#.',
    '#..#..#',
  ],
  people: [
    '.#####.',
    '.#...#.',
    '.#...#.',
    '.#####.',
    '...#...',
    '...#...',
    '.#####.',
  ],
  platforms: [
    '#.....#',
    '.#...#.',
    '..###..',
    '..###..',
    '..###..',
    '.#...#.',
    '#.....#',
  ],
  rakuten: [
    '.......',
    '..###..',
    '.#...#.',
    '#.....#',
    '#######',
    '..#.#..',
    '..#.#..',
  ],
  stores: [
    '...#...',
    '..###..',
    '.#####.',
    '###.###',
    '.#####.',
    '..###..',
    '...#...',
  ],
  systems: [
    '.......',
    '...#...',
    '...#...',
    '..#.#..',
    '##..#.#',
    '....##.',
    '.......',
  ],
  tesla: [
    '.#####.',
    '#.....#',
    '#.###.#',
    '#.#.#.#',
    '#.###.#',
    '#.....#',
    '.#####.',
  ],
  web: [
    '#######',
    '#######',
    '#.....#',
    '#.....#',
    '#.....#',
    '#.....#',
    '#######',
  ],
} as const;

type Moment = keyof typeof GLYPHS;

export {
  CONTACT_ID,
  CONTENT_DELAY,
  GLYPHS,
  MAIN_ID,
  type Moment,
  OPENING,
  RESUME_ENTRY_ID,
  SIGN_OUT_ID,
};
