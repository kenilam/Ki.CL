import { useCallback, useEffect, useRef } from 'react';

// Hooks
import { useFocus, type Gathering } from './use-focus';
import { useScroll } from './use-scroll';
import { usePointer } from '@/flow/use-pointer';
import { useTones } from '@/flow/use-tones';

// Partials
import type { Air } from '@/flow/air';

type Options = {
  /** Where the rods gather at this moment. */
  gather: () => Gathering;
};

/** Reads what the page is doing, once a frame: the mouse, the scroll and the part in view. */
const useAir = ({ gather }: Options) => {
  const focus = useFocus();
  const pointer = usePointer();
  const scroll = useScroll();
  const tones = useTones();
  const latest = useRef({ focus, gather, pointer, scroll, tones });

  useEffect(() => {
    latest.current = { focus, gather, pointer, scroll, tones };
  });

  return useCallback((passed: number): Air => {
    const { focus, gather, pointer, scroll, tones } = latest.current;
    const gathering = gather();

    return {
      focus: focus(passed, gathering),
      passed,
      pointer: pointer(passed),
      scroll: scroll(passed),
      tones: tones(passed, gathering.palette),
    };
  }, []);
};

export { useAir, type Options };
