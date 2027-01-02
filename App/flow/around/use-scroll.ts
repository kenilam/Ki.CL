import { useRef } from 'react';

/** Screens a second past which the sheet gains no more speed. */
const FULL = 4;

/** The scroll's speed in screens a second, down as positive. */
const useScroll = () => {
  const scroll = useRef({ speed: 0, top: 0 });

  return (passed: number) => {
    const { current: last } = scroll;
    const top = window.scrollY / window.innerHeight;
    const speed = passed ? (top - last.top) / passed : 0;
    const held = Math.max(-FULL, Math.min(FULL, speed));

    scroll.current = {
      speed: last.speed + (held - last.speed) * (1 - Math.exp(-passed * 8)),
      top,
    };

    return scroll.current.speed;
  };
};

export { useScroll };
