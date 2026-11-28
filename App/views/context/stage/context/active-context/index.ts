import { useMemo, useRef } from 'react';

// Constants
import { OPENING, type Moment } from '@/views/constants';

const useActiveContext = () => {
  const moment = useRef<Moment>(OPENING);

  return useMemo(() => {
    return {
      mark: (next: Moment) => {
        moment.current = next;
      },
      read: () => {
        return moment.current;
      },
    };
  }, []);
};

export { useActiveContext };
