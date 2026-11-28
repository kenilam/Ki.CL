import React from 'react';

// Context
import { EngineProvider } from './context';

// Partials
import { Cases } from './cases';
import { Runner } from './runner';

/** The engine: the cases, placed where it says, and the runner that plans and plays each job. */
const Engine: React.FunctionComponent = () => {
  return (
    <EngineProvider>
      <Cases />
      <Runner />
    </EngineProvider>
  );
};

export { Engine };
