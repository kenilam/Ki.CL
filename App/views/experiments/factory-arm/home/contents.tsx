import React from 'react';

// Context
import { FactoryArmProvider } from './context';

// Partials
import { Title } from './title';
import { Workspace } from './workspace';

// Kept in the lazy chunk so three.js ships only with this route.
const Contents: React.FunctionComponent = () => {
  return (
    <FactoryArmProvider>
      <Title />
      <Workspace />
    </FactoryArmProvider>
  );
};

export { Contents };
