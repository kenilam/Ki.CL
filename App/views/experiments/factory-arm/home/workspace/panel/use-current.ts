// Context
import { useCellContext } from '@/views/experiments/factory-arm/home/cell-context';
import { useDraftContext } from '@/views/experiments/factory-arm/home/draft-context';

/** The cell as it stands: the Manual tab's case settings, and the obstacles where they stand now. */
const useCurrent = () => {
  const { cell } = useCellContext();
  const { draft } = useDraftContext();

  return () => {
    return { ...draft, obstacles: cell.current?.obstacles.current ?? [] };
  };
};

export { useCurrent };
