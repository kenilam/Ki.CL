type Palette = {
  /** Colour tokens for the edges: lit from above, from below, and the light the page throws back up. */
  rims: [string, string, string];
  /** How strong the highlights and reflections are, from 0 to 1. */
  shine: number;
  /** How pale the stone is. Past 1 its shaded sides turn pale too. Half the rods take the first and half the second, as with the tints. */
  stones: [number, number];
  /** Colour tokens for the highlights and reflections. */
  tints: [string, string];
};

/** The blog's pictures, for the parts of the page that are only words. */
const PAGE: Record<'dark' | 'light', Palette> = {
  dark: {
    rims: ['blue-300', 'red-300', 'yellow-300'],
    shine: 0.05,
    stones: [0.015, 0.01],
    tints: ['white-50', 'white-50'],
  },
  light: {
    rims: ['blue-500', 'red-500', 'grey-300'],
    shine: 1,
    stones: [3.6, 3.4],
    tints: ['white-50', 'white-50'],
  },
};

export { PAGE, type Palette };
