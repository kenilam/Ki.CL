import React from 'react';

// Partials
import { Orb } from '@/views/experiments/daylight/context';
import { GlobeProvider } from './context';

const Globe: React.FunctionComponent = () => {
  return (
    <GlobeProvider>
      <Orb />
    </GlobeProvider>
  );
};

export { Globe };
