import React from 'react';

// Context
import { DemoProvider } from './context';

// Partials
import { Contents } from './contents';

const Demo: React.FunctionComponent = () => {
  return (
    <DemoProvider>
      <Contents />
    </DemoProvider>
  );
};

export { Demo };
