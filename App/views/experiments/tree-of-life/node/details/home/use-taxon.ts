// Context
import { useTreeOfLifeContext } from '@/views/experiments/tree-of-life/context';

// Tree
import type { TreeNode } from '@/views/experiments/tree-of-life/tree';

/** The taxon on screen, straight out of the cache. */
const useTaxon = () => {
  const { find } = useTreeOfLifeContext();
  const { focus } = useTreeOfLifeContext();

  return focus ? (find(focus) as TreeNode | null) : null;
};

export { useTaxon };
