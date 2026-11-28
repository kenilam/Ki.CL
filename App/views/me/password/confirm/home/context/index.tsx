import React, { PropsWithChildren, createContext, useContext } from 'react';

// Hooks
import { useConfirm } from '@/views/me/password/confirm/home/use-confirm';

const Context = createContext<ReturnType<typeof useConfirm> | null>(null);

const ConfirmProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const confirm = useConfirm();

  return <Context.Provider value={confirm}>{children}</Context.Provider>;
};

function useConfirmContext() {
  const confirm = useContext(Context);

  if (!confirm) {
    throw new Error('useConfirmContext needs the ConfirmProvider around it.');
  }

  return confirm;
}

export { ConfirmProvider, useConfirmContext };
