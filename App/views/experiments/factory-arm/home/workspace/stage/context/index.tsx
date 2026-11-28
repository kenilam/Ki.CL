import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Context
import { useWorkspaceContext } from '@/views/experiments/factory-arm/home/workspace/context';

// Hooks
import { useArmContext } from './arm-context';
import { useCasesContext } from './cases-context';
import { useKnowledgeContext } from './knowledge-context';
import { useNoticesContext } from './notices-context';
import { useObstaclesContext } from './obstacles-context';
import { useSelectionContext } from './selection-context';
import { useAttach } from './use-attach';

type ContextValue = ReturnType<typeof useWorkspaceContext> &
  ReturnType<typeof useArmContext> &
  ReturnType<typeof useCasesContext> &
  ReturnType<typeof useKnowledgeContext> &
  ReturnType<typeof useNoticesContext> &
  ReturnType<typeof useObstaclesContext> &
  ReturnType<typeof useSelectionContext>;

const Context = createContext<ContextValue | null>(null);

const StageProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const parent = useWorkspaceContext();
  const arm = useArmContext();
  const cases = useCasesContext(parent);
  const knowledge = useKnowledgeContext(parent);
  const notices = useNoticesContext();
  const obstacles = useObstaclesContext({ ...parent, ...knowledge });
  const selection = useSelectionContext(parent);

  useAttach({ ...parent, ...arm, ...obstacles });

  const value = {
    ...parent,
    ...arm,
    ...cases,
    ...knowledge,
    ...notices,
    ...obstacles,
    ...selection,
  };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useStageContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error('useStageContext needs the StageProvider around it.');
  }

  return context;
};

export { StageProvider, useStageContext };

export { Overlays, toAnchor, toElement } from './overlays';

// For the slices that read another slice.
export type { useKnowledgeContext } from './knowledge-context';
