import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Hooks
import { useReaderContext } from './reader-context';
import { usePlayContext } from './play-context';

type ContextValue = ReturnType<typeof useReaderContext> &
  ReturnType<typeof usePlayContext>;

const Context = createContext<ContextValue | null>(null);

const WhyProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const value = { ...useReaderContext(), ...usePlayContext() };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useWhyContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error('useWhyContext needs the WhyProvider around it.');
  }

  return context;
};

export { WhyProvider, useWhyContext };
export { type Reader } from './reader-context';
