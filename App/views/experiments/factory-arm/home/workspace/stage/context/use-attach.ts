import { useEffect } from 'react';

// Context
import type { useWorkspaceContext } from '@/views/experiments/factory-arm/home/workspace/context';
import type { useArmContext } from './arm-context';
import type { useObstaclesContext } from './obstacles-context';

/** The panel reaches this run's cell through the setup, which outlives it. */
const useAttach = ({
  ask,
  attach,
  obstacles,
  working,
}: Pick<ReturnType<typeof useWorkspaceContext>, 'attach'> &
  Pick<ReturnType<typeof useArmContext>, 'working'> &
  Pick<ReturnType<typeof useObstaclesContext>, 'ask' | 'obstacles'>) => {
  useEffect(() => {
    attach({
      ask,
      busy: () => {
        return working.current?.() ?? false;
      },
      obstacles,
    });

    return () => {
      return attach(null);
    };
  }, [ask, attach, obstacles, working]);
};

export { useAttach };
