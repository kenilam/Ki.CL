import { useMemo, useRef } from 'react';

// Constants
import type { Shot } from '@/views/blog/spatial-css-on-visionos/home/context/shots';

const useShotContext = () => {
  const shot = useRef<Shot>('intro');

  return useMemo(() => {
    return {
      mark: (next: Shot) => {
        shot.current = next;
      },
      read: () => {
        return shot.current;
      },
    };
  }, []);
};

export { useShotContext };
