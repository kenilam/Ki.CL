/** The strokes of three icons from Tabler, TbLanguage, TbMessageDots and TbWorld, on its 24 by 24 grid. `at` is where each one floats, in the same units. */
const ICONS = {
  language: {
    at: [0, 14],
    strokes: [
      'M9 6.371c0 4.418 -2.239 6.629 -5 6.629',
      'M4 6.371h7',
      'M5 9c0 2.144 2.252 3.908 6 4',
      'M12 20l4 -9l4 9',
      'M19.1 18h-6.2',
      'M6.694 3l.793 .582',
    ],
  },
  message: {
    at: [14, -14],
    strokes: [
      'M12 11v.01',
      'M8 11v.01',
      'M16 11v.01',
      'M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3l12 0',
    ],
  },
  world: {
    at: [-14, -14],
    strokes: [
      'M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0',
      'M3.6 9h16.8',
      'M3.6 15h16.8',
      'M11.5 3a17 17 0 0 0 0 18',
      'M12.5 3a17 17 0 0 1 0 18',
    ],
  },
} as const;

type Name = keyof typeof ICONS;

const NAMES = [
  'language',
  'world',
  'message',
] as const satisfies readonly Name[];

const GRID = 24;

/** One step of the icons' grid in the scene. */
const UNIT = 1 / 12;

export { GRID, ICONS, NAMES, UNIT, type Name };
