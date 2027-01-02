import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Hooks
import { useCurrentContext } from './current-context';
import { useReady } from '@/views/use-ready';

type ContextValue = ReturnType<typeof useCurrentContext> &
  ReturnType<typeof useReady>;

const Context = createContext<ContextValue | null>(null);

const HomeProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const current = useCurrentContext();
  const ready = useReady();

  const value = { ...current, ...ready };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useHomeContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error('useHomeContext needs the HomeProvider around it.');
  }

  return context;
};

export { HomeProvider, useHomeContext };
