import React from 'react';

// Context
import { SceneProvider } from './context';

// Partials
import { Contents } from './contents';

const Scene: React.FunctionComponent = () => {
  return (
    <SceneProvider>
      <Contents />
    </SceneProvider>
  );
};

export { Scene };
