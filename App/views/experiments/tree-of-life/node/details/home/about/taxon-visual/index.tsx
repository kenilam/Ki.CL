import React from 'react';

// Partials
import { Panel } from './panel';
import { TaxonVisualProvider } from './context';

/** The taxon's plate, drawn on request. */
const TaxonVisual: React.FunctionComponent = () => {
  return (
    <TaxonVisualProvider>
      <Panel />
    </TaxonVisualProvider>
  );
};

export { TaxonVisual };
