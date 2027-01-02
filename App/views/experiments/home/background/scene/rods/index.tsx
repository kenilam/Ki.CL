import React from 'react';

// Flow
import { Around } from '@/flow';

// Hooks
import { useResponsive } from 'design/hooks';

// Context
import { useHomeContext } from '@/views/experiments/home/context';

// Constants
import { EXPERIMENTS } from '@/views/experiments/home/background/palettes';

type Props = Pick<React.ComponentProps<typeof Around>, 'onMissing'>;

/** The rods take the tones of the experiment in view, and gather on the side it leaves empty. */
const Rods: React.FunctionComponent<Props> = ({ onMissing }) => {
  const { theme } = useResponsive();
  const { read, settle } = useHomeContext();

  const gather = () => {
    const current = read();

    if (!current) {
      return { isOpening: true, name: 'opening', side: 'end' } as const;
    }

    return {
      name: current.plate,
      palette: EXPERIMENTS[theme][current.plate],
      side: current.isOdd ? 'start' : 'end',
    } as const;
  };

  return <Around gather={gather} onDrawn={settle} onMissing={onMissing} />;
};

export { Rods };
