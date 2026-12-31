import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Slices
import { useAddressesContext } from './addresses-context';

type ContextValue = ReturnType<typeof useAddressesContext>;

const Context = createContext<ContextValue | null>(null);

const DemoProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const addresses = useAddressesContext();

  return <Context.Provider value={addresses}>{children}</Context.Provider>;
};

const useDemoContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error('useDemoContext must be used within a DemoProvider');
  }

  return context;
};

export { DemoProvider, useDemoContext };
