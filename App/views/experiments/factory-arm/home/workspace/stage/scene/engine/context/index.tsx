import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Context
import { useStageContext } from '@/views/experiments/factory-arm/home/workspace/stage/context';

// Hooks
import { useConductorContext } from './conductor-context';
import { useHintContext } from './hint-context';

type ContextValue = ReturnType<typeof useStageContext> &
  ReturnType<typeof useConductorContext> &
  ReturnType<typeof useHintContext>;

const Context = createContext<ContextValue | null>(null);

const EngineProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const parent = useStageContext();
  const conductor = useConductorContext(parent);
  const hint = useHintContext(parent);

  const value = { ...parent, ...conductor, ...hint };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useEngineContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error('useEngineContext needs the EngineProvider around it.');
  }

  return context;
};

export { EngineProvider, useEngineContext };
