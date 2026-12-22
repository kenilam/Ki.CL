import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Hooks
import { useReaderContext } from './reader-context';

type ContextValue = ReturnType<typeof useReaderContext>;

const Context = createContext<ContextValue | null>(null);

const GotProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const value = useReaderContext();

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useGotContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error('useGotContext needs the GotProvider around it.');
  }

  return context;
};

export { GotProvider, useGotContext };
export { type Reader } from './reader-context';
