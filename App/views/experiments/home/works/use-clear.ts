import { useEffect, type RefObject } from 'react';

// Context
import { useHomeContext } from '@/views/experiments/home/context';

/** No experiment is current once the list leaves the middle of the window. Between two, the last one stays. */
const useClear = (list: RefObject<HTMLElement | null>) => {
  const { clear } = useHomeContext();

  useEffect(() => {
    if (!list.current) {
      return;
    }

    const observer = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        if (!isIntersecting) {
          clear();
        }
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );

    observer.observe(list.current);

    return () => {
      observer.disconnect();
    };
  }, [clear, list]);
};

export { useClear };
