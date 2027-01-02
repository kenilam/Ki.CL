import { useEffect, useMemo, useState } from 'react';

// Flow
import { ROWS } from '@/flow/constants';
import type { Body } from '@/flow/solver';

// Constants
import { DEPTH, MARGIN } from './constants';

/** The widest the body lies, from its middle, in cells. */
const WIDEST = 18;

/** Of the window, where that is narrower: a phone has little room around its words. */
const SPAN = 0.26;

const toColumns = () => {
  const columns = (ROWS * window.innerWidth) / window.innerHeight + MARGIN * 2;

  return Math.ceil(columns / 16) * 16;
};

const toBody = (columns: number): Body => {
  const width = columns - MARGIN * 2;

  return {
    // About as many as fill a ball a little flatter than it is wide.
    amount: Math.min(WIDEST, width * SPAN) ** 3 * 1.8,
    grid: [columns, ROWS + MARGIN * 2, DEPTH],
    // Where every page's opening gathers them, past the middle.
    toStart: () => {
      const end = document.documentElement.dir === 'rtl' ? -1 : 1;

      return [
        columns / 2 + end * (0.04 + Math.random() * 0.36) * width,
        MARGIN + Math.random() * ROWS,
        (Math.random() + 0.5) * (DEPTH / 2),
      ];
    },
  };
};

const useBody = () => {
  const [columns, setColumns] = useState(toColumns);

  useEffect(() => {
    // Only ever wider: a sheet that reaches past the window does no harm, and a new one starts over.
    const widen = () => {
      setColumns((current) => {
        return Math.max(current, toColumns());
      });
    };

    window.addEventListener('resize', widen);

    return () => {
      window.removeEventListener('resize', widen);
    };
  }, []);

  return useMemo(() => {
    return toBody(columns);
  }, [columns]);
};

export { useBody };
