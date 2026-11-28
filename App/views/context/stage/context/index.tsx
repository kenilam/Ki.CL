import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Context
import { useViewsContext } from '@/views/context';

// Hooks
import { useActiveContext } from './active-context';
import { useAnchorContext } from './anchor-context';
import { useReadyContext } from './ready-context';
import { useResizeContext } from './resize-context';

type ContextValue = ReturnType<typeof useViewsContext> &
  ReturnType<typeof useActiveContext> &
  ReturnType<typeof useAnchorContext> &
  ReturnType<typeof useReadyContext> &
  ReturnType<typeof useResizeContext>;

const Context = createContext<ContextValue | null>(null);

const StageProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const parent = useViewsContext();
  const active = useActiveContext();
  const anchor = useAnchorContext();
  const ready = useReadyContext();
  const resize = useResizeContext();

  const value = { ...parent, ...active, ...anchor, ...ready, ...resize };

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
