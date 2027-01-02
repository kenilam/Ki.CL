import { useMemo, useRef } from 'react';

// Constants
import type { Experiment } from '@/views/routes';

type Current = Pick<Experiment, 'plate'> & { isOdd: boolean };

/** The experiment in the middle of the window, kept in a ref: the background reads it every frame, and nothing renders. */
const useCurrentContext = () => {
  const current = useRef<Current | null>(null);

  return useMemo(() => {
    return {
      clear: () => {
        current.current = null;
      },
      mark: (next: Current) => {
        current.current = next;
      },
      read: () => {
        return current.current;
      },
    };
  }, []);
};

export { useCurrentContext };
