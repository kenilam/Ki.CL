import React from 'react';

// Partials
import { Letter } from './letter';

const Letters: React.FunctionComponent = () => {
  return (['upper', 'lower'] as const).map((id) => {
    return <Letter id={id} key={id} />;
  });
};

export { Letters };
