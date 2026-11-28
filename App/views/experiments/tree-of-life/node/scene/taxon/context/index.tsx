import React, { PropsWithChildren, createContext, useContext } from 'react';

// Hooks
import { useTaxon } from './use-taxon';

// Constants
import { ROOT } from '@/views/experiments/tree-of-life/node/scene/taxon/constants';

// Spec
import type * as Spec from '@/views/experiments/tree-of-life/node/scene/taxon/spec';

type Props = PropsWithChildren<Pick<Spec.Taxon, 'nodeId'>>;

type ContextValue = ReturnType<typeof useTaxon>;

const Context = createContext<ContextValue | null>(null);

const TaxonProvider: React.FunctionComponent<Props> = ({
  children,
  nodeId,
}) => {
  const parent = useContext(Context);
  const taxon = useTaxon(nodeId, parent ? parent.offer : ROOT);

  return <Context.Provider value={taxon}>{children}</Context.Provider>;
};

const useTaxonContext = () => {
  const taxon = useContext(Context);

  if (!taxon) {
    throw new Error('useTaxonContext needs the TaxonProvider around it.');
  }

  return taxon;
};

export { TaxonProvider, useTaxonContext };
