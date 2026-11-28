import React from 'react';

// Partials
import { Entrance } from './entrance';

// Context
import { AccessProvider } from './context';

const Contents: React.FunctionComponent = () => {
  return (
    <AccessProvider>
      <Entrance />
    </AccessProvider>
  );
};

export { Contents };
