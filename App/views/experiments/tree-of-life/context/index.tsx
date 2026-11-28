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

// Mounted by the tree of life route itself, so moving from one node to another changes the value without remounting it.
const TreeOfLifeProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const subtree = useSubtreeContext();
  const lineage = useLineageContext(subtree);
  const animate = useAnimateContext();

  const value = { ...subtree, ...lineage, ...animate };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useTreeOfLifeContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error(
      'useTreeOfLifeContext needs the tree of life route around it.'
    );
  }

  return context;
};

export { TreeOfLifeProvider, useTreeOfLifeContext };
