import React, { PropsWithChildren, createContext, useContext } from 'react';

// Hooks
import { useSearch } from './use-search';

type ContextValue = ReturnType<typeof useSearch>;

const Context = createContext<ContextValue | null>(null);

const SearchProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const search = useSearch();

  return <Context.Provider value={search}>{children}</Context.Provider>;
};

const useSearchContext = () => {
  const search = useContext(Context);

  if (!search) {
    throw new Error('useSearchContext needs the SearchProvider around it.');
  }

  return search;
};

export { SearchProvider, useSearchContext };
