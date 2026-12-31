import React from 'react';

// Partials
import { Bracket } from './bracket';
import { Frame } from './frame';
import { Glass } from './glass';
import { Handle } from './handle';

// Hooks
import { useSearch } from './use-search';

const Lens: React.FunctionComponent = () => {
  const node = useSearch();

  return (
    <group ref={node}>
      <Glass />
      <Frame />
      <group rotation-z={-Math.PI / 4}>
        <Bracket />
        <Handle />
      </group>
    </group>
  );
};

export { Lens };
