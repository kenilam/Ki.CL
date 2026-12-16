import type React from 'react';

// Hooks
import { usePlace } from './use-place';

// Context
import { useDemoContext } from '@/views/blog/css-anchor-positioning/home/article/context/demo';

const STEP = 0.05;

const KEYS: Partial<Record<string, [number, number]>> = {
  ArrowDown: [0, 1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
};

const useKeys = () => {
  const { spot, stage } = useDemoContext();
  const place = usePlace();

  return (event: React.KeyboardEvent<HTMLElement>) => {
    const key = KEYS[event.key];

    if (!key || !stage.current) {
      return;
    }

    event.preventDefault();

    const [x, y] = key;
    const area = stage.current;
    const button = event.currentTarget;
    const rtl = getComputedStyle(area).direction === 'rtl';
    const start = rtl
      ? area.clientWidth - button.offsetLeft - button.offsetWidth
      : button.offsetLeft;

    place(
      button,
      start / area.clientWidth + x * (rtl ? -1 : 1) * STEP,
      spot.block + y * STEP
    );
  };
};

export { useKeys };
