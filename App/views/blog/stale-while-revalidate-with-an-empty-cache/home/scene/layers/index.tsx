import React from 'react';

// Partials
import { Layer } from './layer';

// Constants
import { LAYERS, LEAN } from './constants';

/** The cache: it starts empty and fills from the bottom. */
const Layers: React.FunctionComponent = () => {
  return (
    <group position={[0.3, 0.14, 0.5]} rotation={[LEAN, 0, 0]}>
      {LAYERS.map((layer) => {
        return <Layer {...layer} key={layer.y} />;
      })}
    </group>
  );
};

export { Layers };
