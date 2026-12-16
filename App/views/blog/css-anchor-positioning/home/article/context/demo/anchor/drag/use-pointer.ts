import type React from 'react';
import { useRef } from 'react';

// Hooks
import { usePlace } from './use-place';

// Context
import { useDemoContext } from '@/views/blog/css-anchor-positioning/home/article/context/demo';

type Event = React.PointerEvent<HTMLElement>;

const usePointer = () => {
  const { stage } = useDemoContext();
  const place = usePlace();
  const grab = useRef<{ x: number; y: number } | null>(null);

  const onPointerDown = (event: Event) => {
    const box = event.currentTarget.getBoundingClientRect();

    grab.current = { x: event.clientX - box.left, y: event.clientY - box.top };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: Event) => {
    const area = stage.current;

    if (!grab.current || !area) {
      return;
    }

    const box = area.getBoundingClientRect();
    const left = event.clientX - grab.current.x - box.left - area.clientLeft;
    const top = event.clientY - grab.current.y - box.top - area.clientTop;
    const end = area.clientWidth - left - event.currentTarget.offsetWidth;
    const start = getComputedStyle(area).direction === 'rtl' ? end : left;

    place(
      event.currentTarget,
      start / area.clientWidth,
      top / area.clientHeight
    );
  };

  const onPointerUp = () => {
    grab.current = null;
  };

  return {
    onPointerCancel: onPointerUp,
    onPointerDown,
    onPointerMove,
    onPointerUp,
  };
};

export { usePointer };
