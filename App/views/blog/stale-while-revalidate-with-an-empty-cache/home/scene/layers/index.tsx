import React from 'react';

// Partials
import { Layer } from './layer';

// Constants
import { LEAN, PLACES } from './constants';

/** The cache: its oldest layer leaves from the bottom, and a new one lands on top. */
const Layers: React.FunctionComponent = () => {
  return (
    <group position={[0.3, 0.02, 0.5]} rotation={[LEAN, 0, 0]}>
      {PLACES.map((place) => {
        return <Layer key={place} place={place} />;
      })}
    </group>
  );
};

export { Layers };
