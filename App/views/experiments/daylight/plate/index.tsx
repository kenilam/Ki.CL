import React from 'react';

// Partials
import { Orb } from '@/views/experiments/daylight/context';
import { PlateProvider } from './context';

/** The drawing with no places marked, for the experiments home. */
const Plate: React.FunctionComponent = () => {
  return (
    <PlateProvider>
      <Orb />
    </PlateProvider>
  );
};

export { Plate };
