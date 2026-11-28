import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Hooks
import { useOpenedContext } from './opened-context';

type ContextValue = ReturnType<typeof useOpenedContext>;

const Context = createContext<ContextValue | null>(null);

const QuotesProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const opened = useOpenedContext();

  const value = { ...opened };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useQuotesContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error('useQuotesContext needs the QuotesProvider around it.');
  }

  return context;
};

export { QuotesProvider, useQuotesContext };
