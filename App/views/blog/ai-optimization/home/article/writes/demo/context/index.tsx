import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Hooks
import { useAnswersContext } from './answers-context';
import { useViewContext } from './view-context';

type ContextValue = ReturnType<typeof useAnswersContext> &
  ReturnType<typeof useViewContext>;

const Context = createContext<ContextValue | null>(null);

const WritesProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const answers = useAnswersContext();
  const view = useViewContext();

  const value = { ...answers, ...view };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useWritesContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error('useWritesContext needs the WritesProvider around it.');
  }

  return context;
};

export { WritesProvider, useWritesContext };
export { type View } from './view-context';
