import React from 'react';

// Views
import { Place } from '@/views/blog/context';

// Partials
import { Frame } from './frame';
import { Sheet } from './sheet';

// Constants
import { LOOK } from '@/views/blog/html-in-canvas/constants';

const SIZE = { height: 4.2, width: 5.3 };

const Scene: React.FunctionComponent = () => {
  return (
    <Place look={LOOK} size={SIZE}>
      <Frame />
      <Sheet />
    </Place>
  );
};

export { Scene };
