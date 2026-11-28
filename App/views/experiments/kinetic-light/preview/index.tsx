import React from 'react';

// Context
import {
  Backdrop,
  KineticLightProvider,
} from '@/views/experiments/kinetic-light/context';

// The backdrop, for the pages outside this route that show it.
const Preview: React.FunctionComponent = () => {
  return (
    <KineticLightProvider>
      <Backdrop />
    </KineticLightProvider>
  );
};

export { Preview };
