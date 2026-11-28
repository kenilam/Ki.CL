// Context
import { useFactoryArmContext } from '@/views/experiments/factory-arm/home/context';

/** The cell as it stands: the Manual tab's case settings, and the obstacles where they stand now. */
const useCurrent = () => {
  const { cell } = useFactoryArmContext();
  const { draft } = useFactoryArmContext();

  return () => {
    return { ...draft, obstacles: cell.current?.obstacles.current ?? [] };
  };
};

export { useCurrent };
