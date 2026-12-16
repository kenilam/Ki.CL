import React from 'react';

// Hooks
import { usePlace } from './use-place';

// Partials
import { Dropdown } from './dropdown';
import { Pointer } from './pointer';
import { Trigger } from './trigger';

const Scene: React.FunctionComponent = () => {
  const node = usePlace();

  return (
    <group ref={node}>
      <Trigger />
      <Dropdown />
      <Pointer />
    </group>
  );
};

export { Scene };
