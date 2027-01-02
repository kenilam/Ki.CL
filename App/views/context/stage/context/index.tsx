import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Context
import { useViewsContext } from '@/views/context';

// Hooks
import { useAnchorContext } from './anchor-context';
import { useResizeContext } from './resize-context';
import { useReady } from '@/views/use-ready';

type ContextValue = ReturnType<typeof useViewsContext> &
  ReturnType<typeof useAnchorContext> &
  ReturnType<typeof useReady> &
  ReturnType<typeof useResizeContext>;

const Context = createContext<ContextValue | null>(null);

const StageProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const parent = useViewsContext();
  const anchor = useAnchorContext();
  const ready = useReady();
  const resize = useResizeContext();

  const value = { ...parent, ...anchor, ...ready, ...resize };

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
