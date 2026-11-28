import React, { createContext, useContext } from 'react';

// Hooks
import { useConfirm } from './use-confirm';

const Context = createContext<ReturnType<typeof useConfirm> | null>(null);

const SignOutProvider: React.FunctionComponent<React.PropsWithChildren> = ({
  children,
}) => {
  const value = useConfirm();

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useSignOutContext = () => {
  const value = useContext(Context);

  if (!value) {
    throw new Error('useSignOutContext needs the SignOutProvider around it.');
  }

  return value;
};

export { SignOutProvider, useSignOutContext };
