import React, { PropsWithChildren, createContext, useContext } from 'react';

// Hooks
import { useDelete } from '@/views/me/home/delete/use-delete';

const Context = createContext<ReturnType<typeof useDelete> | null>(null);

const DeleteProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const deletion = useDelete();

  return <Context.Provider value={deletion}>{children}</Context.Provider>;
};

function useDeleteContext() {
  const value = useContext(Context);

  if (!value) {
    throw new Error('useDeleteContext needs the DeleteProvider around it.');
  }

  return value;
}

export { DeleteProvider, useDeleteContext };
