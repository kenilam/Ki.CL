import { useEffect } from 'react';

// Context
import { useFactoryArmContext } from '@/views/experiments/factory-arm/home/context';
import { useArmContext } from '@/views/experiments/factory-arm/home/workspace/arm-context';
import { useObstaclesContext } from '@/views/experiments/factory-arm/home/workspace/obstacles-context';

/** The panel reaches this run's cell through the setup, which outlives it. */
const useAttach = () => {
  const { attach } = useFactoryArmContext();
  const { working } = useArmContext();
  const { obstacles, write } = useObstaclesContext();

  useEffect(() => {
    attach({
      ask: write.ask,
      busy: () => working.current?.() ?? false,
      obstacles,
    });

    return () => attach(null);
  }, [attach, obstacles, working, write]);
};

export { useAttach };
