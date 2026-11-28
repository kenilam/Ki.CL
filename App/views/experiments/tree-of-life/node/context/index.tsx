import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Hooks
import { useAnimateContext } from './animate-context';
import { useLineageContext } from './lineage-context';
import { useSubtreeContext } from './subtree-context';

type ContextValue = ReturnType<typeof useAnimateContext> &
  ReturnType<typeof useLineageContext> &
  ReturnType<typeof useSubtreeContext>;

const Context = createContext<ContextValue | null>(null);

// The node route stays mounted while the visitor moves from one taxon to another, so the value changes without a remount.
const NodeProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const subtree = useSubtreeContext();
  const lineage = useLineageContext(subtree);
  const animate = useAnimateContext();

  const value = { ...subtree, ...lineage, ...animate };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useNodeContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error('useNodeContext needs the tree of life node around it.');
  }

  return context;
};

export { NodeProvider, useNodeContext };

// For the slices that read another slice.
export type { useSubtreeContext } from './subtree-context';
