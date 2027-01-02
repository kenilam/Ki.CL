import { useEffect, useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Constants
import { CLASS_NAME } from './constants';

/** Screens a second that count as full speed. */
const FULL = 5;

/** Milliseconds the speed takes to catch up with the scroll, and to settle after it. */
const SETTLE = 120;

/** Writes the scroll's speed on the element, from -1 going up to 1 going down. CSS can't read a speed. */
const useSpeed = <Element extends HTMLElement>() => {
  const { prefersReducedMotion } = useResponsive();
  const ref = useRef<Element>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element || prefersReducedMotion) {
      return;
    }

    let frame = 0;
    let speed = 0;
    let last = { time: 0, top: window.scrollY };

    const step = (time: number) => {
      const elapsed = Math.max(time - last.time, 1);
      const moved = (window.scrollY - last.top) / window.innerHeight;
      const target = Math.max(
        -1,
        Math.min(1, (moved / elapsed) * (1000 / FULL))
      );

      speed += (target - speed) * (1 - Math.exp(-elapsed / SETTLE));
      last = { time, top: window.scrollY };

      const settled = moved === 0 && Math.abs(speed) < 0.002;

      element.style.setProperty(
        `--${CLASS_NAME}--speed`,
        settled ? '0' : speed.toFixed(4)
      );
      frame = settled ? 0 : window.requestAnimationFrame(step);
    };

    const start = () => {
      if (frame) {
        return;
      }

      last.time = performance.now();
      frame = window.requestAnimationFrame(step);
    };

    window.addEventListener('scroll', start, { passive: true });

    return () => {
      window.removeEventListener('scroll', start);
      window.cancelAnimationFrame(frame);
      element.style.removeProperty(`--${CLASS_NAME}--speed`);
    };
  }, [prefersReducedMotion]);

  return ref;
};

export { useSpeed };
