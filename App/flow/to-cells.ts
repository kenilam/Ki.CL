// Constants
import { ROWS } from '@/flow/constants';

/** From pixels in the window to cells from its middle, with up as positive. */
const toCells = (left: number, top: number) => {
  const cell = ROWS / window.innerHeight;

  return {
    x: (left - window.innerWidth / 2) * cell,
    y: (window.innerHeight / 2 - top) * cell,
  };
};

export { toCells };
