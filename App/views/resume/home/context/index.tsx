import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Views
import { NotFound } from '@/views/context';

// Hooks
import { useVersionContext } from './version-context';

type ContextValue = NonNullable<ReturnType<typeof useVersionContext>>;

/** The version on the page. Every section reads its own part from here. */
const Context = createContext<ContextValue | null>(null);

const ResumeHomeProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const version = useVersionContext();

  if (!version) {
    return <NotFound />;
  }

  const value = { ...version };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useResumeHomeContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error(
      'useResumeHomeContext needs the ResumeHomeProvider around it.'
    );
  }

  return context;
};

export { ResumeHomeProvider, useResumeHomeContext };
