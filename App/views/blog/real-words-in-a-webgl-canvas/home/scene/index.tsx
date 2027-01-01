import React from 'react';

// Views
import { Place } from '@/views/blog/context';

// Partials
import { Grains } from './grains';
import { Plate } from './plate';

// Constants
import { LOOK } from '@/views/blog/real-words-in-a-webgl-canvas/constants';

const SIZE = { height: 4.2, width: 5.3 };

const Scene: React.FunctionComponent = () => {
  return (
    <Place look={LOOK} size={SIZE}>
      <Plate />
      <Grains />
    </Place>
  );
};

export { Scene };
