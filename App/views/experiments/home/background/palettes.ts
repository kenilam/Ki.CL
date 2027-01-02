// Flow
import type { Palette } from '@/flow';

import type { Experiment } from '@/views/routes';

type Palettes = Record<Experiment['plate'], Palette>;

/** The colours of each experiment's own picture. */
const LIGHT: Palettes = {
  'color-swatches': {
    rims: ['white-50', 'grey-500', 'grey-300'],
    shine: 1,
    stones: [0.95, 0.02],
    tints: ['white-50', 'white-50'],
  },
  daylight: {
    rims: ['blue-300', 'orange-300', 'yellow-100'],
    shine: 1,
    stones: [0.85, 0.85],
    tints: ['orange-200', 'blue-200'],
  },
  'factory-arm': {
    rims: ['orange-200', 'orange-400', 'orange-200'],
    shine: 1,
    stones: [0.9, 0.8],
    tints: ['orange-300', 'orange-200'],
  },
  gargantua: {
    rims: ['grey-300', 'grey-600', 'grey-500'],
    shine: 1,
    stones: [0.3, 0.12],
    tints: ['grey-300', 'grey-400'],
  },
  'image-agent': {
    rims: ['yellow-300', 'orange-500', 'yellow-500'],
    shine: 1,
    stones: [0.5, 0.4],
    tints: ['orange-300', 'yellow-400'],
  },
  'kinetic-light': {
    rims: ['green-200', 'red-300', 'red-200'],
    shine: 1,
    stones: [0.8, 0.8],
    tints: ['red-100', 'green-100'],
  },
  'music-visualiser': {
    rims: ['blue-300', 'yellow-300', 'green-300'],
    shine: 1,
    stones: [0.85, 0.85],
    tints: ['blue-200', 'yellow-200'],
  },
  'tree-of-life': {
    rims: ['green-200', 'green-400', 'green-200'],
    shine: 1,
    stones: [0.8, 0.7],
    tints: ['green-100', 'green-50'],
  },
};

/** Dark stone with dim highlights on the dark page, so the colours show mostly on the edges. */
const NIGHT: Pick<Palette, 'shine' | 'stones'> = {
  shine: 0.05,
  stones: [0.015, 0.01],
};

const DARK: Palettes = {
  'color-swatches': { ...LIGHT['color-swatches'], shine: NIGHT.shine },
  daylight: { ...LIGHT.daylight, ...NIGHT },
  'factory-arm': { ...LIGHT['factory-arm'], ...NIGHT },
  gargantua: { ...LIGHT.gargantua, ...NIGHT },
  'image-agent': { ...LIGHT['image-agent'], ...NIGHT },
  'kinetic-light': { ...LIGHT['kinetic-light'], ...NIGHT },
  'music-visualiser': { ...LIGHT['music-visualiser'], ...NIGHT },
  'tree-of-life': { ...LIGHT['tree-of-life'], ...NIGHT },
};

const EXPERIMENTS = { dark: DARK, light: LIGHT };

export { EXPERIMENTS };
