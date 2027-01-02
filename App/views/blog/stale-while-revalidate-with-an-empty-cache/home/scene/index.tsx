import React from 'react';

// Views
import { Place } from '@/views/blog/context';

// Partials
import { Layers } from './layers';
import { Plate } from './plate';

// Constants
import { LOOK } from '@/views/blog/stale-while-revalidate-with-an-empty-cache/constants';

const SIZE = { height: 4.2, width: 5.3 };

const Scene: React.FunctionComponent = () => {
  return (
    <Place look={LOOK} size={SIZE}>
      <Plate />
      <Layers />
    </Place>
  );
};

export { Scene };
