import { useMemo, useState } from 'react';

// Context
import type { useWorkspaceContext } from '@/views/experiments/factory-arm/home/workspace/context';

/** The obstacle the operator picked to move or take away. */
const useSelectionContext = ({
  applied,
}: Pick<ReturnType<typeof useWorkspaceContext>, 'applied'>) => {
  // One obstacle starts selected, so its arrows show that obstacles can be picked and moved.
  const [selected, select] = useState<string | null>(() => {
    return applied.obstacles[0]?.id ?? null;
  });

  return useMemo(() => {
    return { select, selected };
  }, [selected]);
};

export { useSelectionContext };
