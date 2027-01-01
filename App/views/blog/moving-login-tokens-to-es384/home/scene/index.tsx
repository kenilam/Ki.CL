import React from 'react';

// Views
import { Place } from '@/views/blog/context';

// Partials
import { Key } from './key';
import { Plate } from './plate';

// Constants
import { LOOK } from '@/views/blog/moving-login-tokens-to-es384/constants';

const SIZE = { height: 4.2, width: 5.3 };

const Scene: React.FunctionComponent = () => {
  return (
    <Place look={LOOK} size={SIZE}>
      <Plate />
      <Key />
    </Place>
  );
};

export { Scene };
