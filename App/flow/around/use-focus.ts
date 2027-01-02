import { useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Constants
import { ROWS } from '@/flow/constants';

// Partials
import type { Palette } from '@/flow/palette';

/** The empty side of a part of the page, for the rods to gather on. */
type Gathering = {
  /** Keeps them next to the title, in the middle of the window, where the opening has nothing else. */
  isOpening?: boolean;
  /** Keeps them above the words in the lower corner. */
  isRaised?: boolean;
  /** Another name is another part, which blows them apart. */
  name: string;
  /** The page's own tones when left out. */
  palette?: Palette;
  side: 'end' | 'start';
};

/** The place the rods are held in, and `stir`, the blast as another part of the page arrives, which dies down. */
const useFocus = () => {
  const { isNarrow } = useResponsive();
  const focus = useRef({ name: '', stir: 0 });

  return (passed: number, { isOpening, isRaised, name, side }: Gathering) => {
    const { current: last } = focus;
    const width = (ROWS * window.innerWidth) / window.innerHeight;
    const start = document.documentElement.dir === 'rtl' ? 1 : -1;
    const empty = side === 'start' ? start : -start;

    focus.current = {
      name,
      // With no time passing they are only being put in place.
      stir:
        passed && name !== last.name ? 1 : last.stir * Math.exp(-passed * 4),
    };

    return {
      // A phone has no empty side, so there part of them goes past the edge.
      side: isNarrow
        ? {
            height: ROWS * 1.4,
            width: width * 0.9,
            x: empty * width * 0.5,
            y: 0,
          }
        : {
            height: ROWS * (isRaised ? 0.8 : 1.5),
            width: width * 0.26,
            x: empty * width * (isOpening ? 0.22 : 0.42),
            // A little high, since the words take the lower corner.
            y: ROWS * (isRaised ? 0.24 : 0.06),
          },
      stir: focus.current.stir,
    };
  };
};

export { useFocus, type Gathering };
