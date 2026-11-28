// Context
import { useFactoryArmContext } from '@/views/experiments/factory-arm/home/context';

/**
 * Whether the cell differs from the preset it started from: an obstacle
 * moved, added or taken away, or the cases set differently in Manual.
 */
const useChanged = () => {
  const { applied, edited } = useFactoryArmContext();
  const { draft } = useFactoryArmContext();

  return (
    edited ||
    draft.stacks !== applied.stacks ||
    draft.pile.layers !== applied.pile.layers ||
    draft.pile.seed !== applied.pile.seed
  );
};

export { useChanged };
