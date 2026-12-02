import { useEffect } from 'react';

import * as timings from './timings';

// The first page load's timings, from the page the visit landed on.
function useTimings(path: string | null) {
  useEffect(() => {
    if (path === null) {
      return;
    }

    timings.start(path);
  }, [path]);
}

export { useTimings };
