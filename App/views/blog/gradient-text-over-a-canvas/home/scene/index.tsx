import React from 'react';

// Views
import { Place } from '@/views/blog/context';

// Partials
import { Blocks } from './blocks';
import { Letters } from './letters';
import { Plate } from './plate';

// Constants
import { LOOK } from '@/views/blog/gradient-text-over-a-canvas/constants';

const SIZE = { height: 4.2, width: 5.3 };

const Scene: React.FunctionComponent = () => {
  return (
    <Place look={LOOK} size={SIZE}>
      <Plate />
      <Blocks />
      <Letters />
    </Place>
  );
};

export { Scene };
