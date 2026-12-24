import React from 'react';

// Hooks
import { usePlace } from './use-place';

// Partials
import { Icons } from './icons';

const Scene: React.FunctionComponent = () => {
  const node = usePlace();

  return (
    <group ref={node}>
      <Icons />
    </group>
  );
};

export { Scene };
