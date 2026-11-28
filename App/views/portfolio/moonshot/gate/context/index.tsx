import React, { createContext, useContext } from 'react';

// Components
import { Spinner } from 'design/components';

// Hooks
import { useAccess } from './use-access';

type ContextValue = Omit<ReturnType<typeof useAccess>, 'loading'>;

const Context = createContext<ContextValue | null>(null);

const AccessProvider: React.FunctionComponent<React.PropsWithChildren> = ({
  children,
}) => {
  const { allowed, loading, signedIn } = useAccess();

  if (loading) {
    return <Spinner />;
  }

  return (
    <Context.Provider value={{ allowed, signedIn }}>
      {children}
    </Context.Provider>
  );
};

const useAccessContext = () => {
  const access = useContext(Context);

  if (!access) {
    throw new Error('useAccessContext needs the AccessProvider around it.');
  }

  return access;
};

export { AccessProvider, useAccessContext };
