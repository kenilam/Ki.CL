import { useEffect } from 'react';

// Three
import { Fiber } from '@/three';

/** With reduced motion the canvas draws only when asked, and the slots its scenes sit in still move. */
const Redraw = () => {
  const invalidate = Fiber.useThree(({ invalidate }) => {
    return invalidate;
  });

  useEffect(() => {
    const redraw = () => {
      invalidate();
    };
    const observer = new ResizeObserver(redraw);

    observer.observe(document.body);
    window.addEventListener('scroll', redraw, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', redraw);
    };
  }, [invalidate]);

  return null;
};

export { Redraw };
