import React, { PropsWithChildren, createContext, useContext } from 'react';

// Hooks
import { useCage } from './use-cage';

type ContextValue = ReturnType<typeof useCage>;

const Context = createContext<ContextValue | null>(null);

const GlobeProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const cage = useCage();

  return <Context.Provider value={cage}>{children}</Context.Provider>;
};

const useGlobeContext = () => {
  const cage = useContext(Context);

  if (!cage) {
    throw new Error('useGlobeContext needs the GlobeProvider around it.');
  }

  return cage;
};

export { GlobeProvider, useGlobeContext };
