import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Hooks
import { useCaseContext } from './case-context';
import { usePlayContext } from './play-context';

type ContextValue = ReturnType<typeof useCaseContext> &
  ReturnType<typeof usePlayContext>;

const Context = createContext<ContextValue | null>(null);

const WrongProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const value = { ...useCaseContext(), ...usePlayContext() };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useWrongContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error('useWrongContext needs the WrongProvider around it.');
  }

  return context;
};

export { WrongProvider, useWrongContext };
export { type Case } from './case-context';
