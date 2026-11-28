import React from 'react';

// Partials
import { Copies } from './copies';
import { SheetProvider } from './context';

const Sheet: React.FunctionComponent = () => {
  return (
    <SheetProvider>
      <Copies />
    </SheetProvider>
  );
};

export { Sheet };
