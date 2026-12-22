import React from 'react';

// Hooks
import { usePlace } from './use-place';

// Partials
import { Picture } from './picture';
import { Scan } from './scan';
import { Sheet } from './sheet';
import { Words } from './words';

const Scene: React.FunctionComponent = () => {
  const node = usePlace();

  return (
    <group ref={node}>
      <Sheet />
      <Picture />
      <Words />
      <Scan />
    </group>
  );
};

export { Scene };
