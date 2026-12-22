import React from 'react';

// Hooks
import { usePlace } from './use-place';

// Partials
import { Person } from './person';
import { Program } from './program';

const Scene: React.FunctionComponent = () => {
  const node = usePlace();

  return (
    <group ref={node}>
      <Person />
      <Program />
    </group>
  );
};

export { Scene };
