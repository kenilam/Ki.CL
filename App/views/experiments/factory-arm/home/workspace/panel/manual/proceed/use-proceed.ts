// Context
import { useFactoryArmContext } from '@/views/experiments/factory-arm/home/context';

// Partials
import { useCurrent } from '@/views/experiments/factory-arm/home/workspace/panel/use-current';

/** Builds the cell again as it stands; while the arm is working, asks first. */
const useProceed = () => {
  const { start } = useFactoryArmContext();
  const current = useCurrent();

  return () => {
    start(current());
  };
};

export { useProceed };
