import React from 'react';

// Hooks
import { usePlace } from './use-place';

// Partials
import { Color } from './color';
import { Stencil } from './stencil';

const Scene: React.FunctionComponent = () => {
  const node = usePlace();

  return (
    <group ref={node}>
      <Color />
      <Stencil />
    </group>
  );
};

export { Scene };
