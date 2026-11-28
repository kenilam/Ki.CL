// Context
import { useNodeContext } from '@/views/experiments/tree-of-life/node/context';
import { useTaxonContext } from '@/views/experiments/tree-of-life/node/scene/taxon/context';

type Variant = 'active' | 'origin';

const useVariant = (): Variant | null => {
  const { isRoot, nodeId } = useTaxonContext();
  const { focus } = useNodeContext();

  // If the focus is the origin, the ripple wins: being here is the more immediate fact.
  if (nodeId === focus) {
    return 'active';
  }

  return isRoot ? 'origin' : null;
};

export { type Variant, useVariant };
