import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Hooks
import { useCaseContext } from './case-context';
import { useRunContext } from './run-context';

type ContextValue = ReturnType<typeof useCaseContext> &
  ReturnType<typeof useRunContext>;

const Context = createContext<ContextValue | null>(null);

const WrongProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const choice = useCaseContext();
  const run = useRunContext();

  const value = { ...choice, ...run };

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
