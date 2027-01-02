import { useCallback, useEffect, useRef, type RefObject } from 'react';

// Flow
import { toCells, usePointer, useTones, type Air } from '@/flow';

// Constants
import { FOCUS } from './constants';

const toPlace = ({ current }: RefObject<HTMLElement | null>) => {
  return current?.getBoundingClientRect() ?? new DOMRect();
};

/** The mouse as it lies over this canvas, which is smaller than the window and moves with the page. */
const useAir = (box: RefObject<HTMLElement | null>) => {
  const pointer = usePointer();
  const tones = useTones();
  const latest = useRef({ pointer, tones });

  useEffect(() => {
    latest.current = { pointer, tones };
  });

  return useCallback(
    (passed: number): Air => {
      const { pointer, tones } = latest.current;
      const { height, left, top, width } = toPlace(box);
      const scale = height ? window.innerHeight / height : 1;
      const middle = toCells(left + width / 2, top + height / 2);
      const { dragX, dragY, glow, x, y } = pointer(passed);

      return {
        focus: FOCUS,
        passed,
        pointer: {
          dragX: dragX * scale,
          dragY: dragY * scale,
          glow,
          x: (x - middle.x) * scale,
          y: (y - middle.y) * scale,
        },
        scale,
        scroll: 0,
        tones: tones(passed),
      };
    },
    [box]
  );
};

export { useAir };
