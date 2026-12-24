import React from 'react';

// Hooks
import { usePlace } from './use-place';

// Partials
import { Cards } from './cards';

const Scene: React.FunctionComponent = () => {
  const node = usePlace();

  return (
    <group ref={node}>
      <Cards />
    </group>
  );
};

export { Scene };
