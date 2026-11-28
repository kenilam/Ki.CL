import React from 'react';

// Partials
import { Card } from './card';
import { ConfirmProvider } from './context';

/** Where the emailed link lands. */
const Contents: React.FunctionComponent = () => {
  return (
    <ConfirmProvider>
      <Card />
    </ConfirmProvider>
  );
};

export { Contents };
