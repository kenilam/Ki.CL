import React from 'react';

// Hooks
import { usePlace } from './use-place';

// Partials
import { Field } from './field';
import { Rows } from './rows';
import { Sheet } from './sheet';

const Scene: React.FunctionComponent = () => {
  const node = usePlace();

  return (
    <group ref={node}>
      <Sheet />
      <Field />
      <Rows />
    </group>
  );
};

export { Scene };
