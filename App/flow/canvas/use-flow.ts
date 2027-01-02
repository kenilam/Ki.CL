import { useEffect, useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Partials
import type { Air } from '@/flow/air';
import { createFlow, type Flow } from '@/flow/create-flow';
import type { Body } from '@/flow/solver';

/** Steps taken before the body is first drawn, so nobody sees it fall into place. */
const SETTLED = 60;

/** Steps it takes to gather in another place, for a visitor who asked for less motion. */
const ASIDE = 90;

/** Those steps at a time. All at once on every frame of a scroll would hold the page up. */
const PACE = 6;

const STEP = 1 / 60;

type Options = {
  /** Has to stay the same object, since a new one starts over. */
  body: Body;
  /** Whether they gather in another place as the page scrolls. */
  canTravel?: boolean;
  /** Once the rods are in place and drawn. */
  onDrawn?: () => void;
  /** When the browser or the graphics card can't draw them. */
  onMissing?: () => void;
  /** What the page is doing, asked once a frame with the seconds since the last. Has to stay the same. */
  read: (passed: number) => Air;
};

/** Draws the rods on the canvas that takes the ref. */
const useFlow = ({
  body,
  canTravel = false,
  onDrawn,
  onMissing,
  read,
}: Options) => {
  const { prefersReducedMotion: still } = useResponsive();
  const canvas = useRef<HTMLCanvasElement>(null);
  const latest = useRef({ onDrawn, onMissing });

  useEffect(() => {
    latest.current = { onDrawn, onMissing };
  });

  useEffect(() => {
    const stop = new AbortController();
    let flow: Flow | null = null;
    let frame = 0;
    let isSeen = true;
    let last = performance.now();
    let left = ASIDE;

    // Blown apart they would stop in pieces.
    const toCalm = (air: Air) => {
      return { ...air, focus: { ...air.focus, stir: 0 } };
    };

    const jump = () => {
      const air = read(STEP);

      left = canTravel ? left - PACE : 0;

      if (canTravel) {
        flow?.settle(toCalm(air), PACE);
      }

      flow?.draw(read(0));

      return left > 0;
    };

    const play = (passed: number) => {
      flow?.draw(read(passed));

      return true;
    };

    const draw = (time: number) => {
      const passed = Math.min((time - last) / 1000, STEP);
      const move = still ? jump : play;

      last = time;
      frame = move(passed) && isSeen ? requestAnimationFrame(draw) : 0;
    };

    const again = () => {
      frame ||= requestAnimationFrame(draw);
    };

    // Out of the window it rests.
    const observer = new IntersectionObserver(([entry]) => {
      isSeen = entry.isIntersecting;

      if (isSeen && flow) {
        again();
      }
    });

    const clear = () => {
      left = ASIDE;
      again();
    };

    const start = async () => {
      if (!canvas.current) {
        return;
      }

      flow = await createFlow({
        body,
        canvas: canvas.current,
        page: read(0),
        signal: stop.signal,
      });

      if (stop.signal.aborted) {
        flow?.destroy();

        return;
      }

      if (!flow) {
        latest.current.onMissing?.();

        return;
      }

      // No time passing puts them in their place without a blast.
      read(0);
      flow.settle(read(STEP), SETTLED);

      // For when they hold still. The experiment in the middle is known a moment after the scroll.
      ['scroll', 'scrollend', 'resize'].forEach((name) => {
        window.addEventListener(name, clear, { signal: stop.signal });
      });
      // A new theme takes a moment to fade in.
      window.addEventListener('transitionend', again, { signal: stop.signal });

      again();
      observer.observe(canvas.current);
      latest.current.onDrawn?.();
    };

    void start();

    return () => {
      stop.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
      flow?.destroy();
    };
  }, [body, canTravel, read, still]);

  return canvas;
};

export { useFlow, type Options };
