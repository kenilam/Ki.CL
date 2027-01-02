import { useEffect, useRef } from 'react';

import { toCells } from './to-cells';

/** Where the mouse is, and how far it drags what lies under it. The canvas lets every press through, so the window listens. */
const usePointer = () => {
  const pointer = useRef({ dragX: 0, dragY: 0, glow: 0, x: 0, y: 0 });
  const place = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const move = ({ clientX, clientY, pointerType }: PointerEvent) => {
      if (pointerType !== 'touch') {
        place.current = toCells(clientX, clientY);
      }
    };

    const leave = () => {
      place.current = null;
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);

    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (passed: number) => {
    const { current: last } = pointer;
    const at = place.current ?? last;
    // The first sight of the mouse isn't a movement from the middle.
    const from = last.glow > 0.01 ? last : at;
    const ease = 1 - Math.exp(-passed * 24);
    const glow = place.current ? 1 : 0;

    pointer.current = {
      dragX: last.dragX + (at.x - from.x - last.dragX) * ease,
      dragY: last.dragY + (at.y - from.y - last.dragY) * ease,
      glow: last.glow + (glow - last.glow) * (1 - Math.exp(-passed * 4)),
      x: at.x,
      y: at.y,
    };

    return pointer.current;
  };
};

export { usePointer };
