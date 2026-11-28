import { useEffect } from 'react';

// Hooks
import { useInView } from 'design/hooks';
import { useSpatialCssOnVisionosHomeContext } from './context';

// Constants
import type { Shot } from '@/views/blog/spatial-css-on-visionos/home/context';

const useSection = <Element extends HTMLElement>(shot: Shot) => {
  const { mark } = useSpatialCssOnVisionosHomeContext();
  const { inView, ref } = useInView<Element>({
    rootMargin: '-50% 0px -50% 0px',
  });

  useEffect(() => {
    if (!inView) {
      return;
    }

    mark(shot);
  }, [inView, mark, shot]);

  return ref;
};

export { useSection };
