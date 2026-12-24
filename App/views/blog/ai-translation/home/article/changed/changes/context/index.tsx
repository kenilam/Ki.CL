import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Hooks
import { useTagContext } from './tag-context';

type ContextValue = ReturnType<typeof useTagContext>;

const Context = createContext<ContextValue | null>(null);

const ChangesProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const value = useTagContext();

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useChangesContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error('useChangesContext needs the ChangesProvider around it.');
  }

  return context;
};

export { ChangesProvider, useChangesContext };
