import React, { PropsWithChildren, createContext, useContext } from 'react';

// Hooks
import { useTaxonVisual } from '@/views/experiments/tree-of-life/node/details/home/about/taxon-visual/use-taxon-visual';

type ContextValue = ReturnType<typeof useTaxonVisual>;

const Context = createContext<ContextValue | null>(null);

const TaxonVisualProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const taxonVisual = useTaxonVisual();

  return <Context.Provider value={taxonVisual}>{children}</Context.Provider>;
};

const useTaxonVisualContext = () => {
  const taxonVisual = useContext(Context);

  if (!taxonVisual) {
    throw new Error(
      'useTaxonVisualContext needs the TaxonVisualProvider around it.'
    );
  }

  return taxonVisual;
};

export { TaxonVisualProvider, useTaxonVisualContext };
