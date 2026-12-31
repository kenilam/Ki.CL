import React from 'react';

// Hooks
import { usePlace } from './use-place';

// Partials
import { Bars } from './bars';
import { Hexagon } from './hexagon';
import { Lens } from './lens';
import { Turn } from './turn';

const Scene: React.FunctionComponent = () => {
  const node = usePlace();

  return (
    <group ref={node}>
      <Turn>
        <Hexagon />
        <Bars />
        <Lens />
      </Turn>
    </group>
  );
};

export { Scene };
