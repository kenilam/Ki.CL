// Context
import { useNodeContext } from '@/views/experiments/tree-of-life/node/context';

// Tree
import type { TreeNode } from '@/views/experiments/tree-of-life/tree';

/** The taxon on screen, straight out of the cache. */
const useTaxon = () => {
  const { find } = useNodeContext();
  const { focus } = useNodeContext();

  return focus ? (find(focus) as TreeNode | null) : null;
};

export { useTaxon };
