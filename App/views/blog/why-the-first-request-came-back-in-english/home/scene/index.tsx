import React from 'react';

// Views
import { Place } from '@/views/blog/context';

// Partials
import { Cards } from './cards';
import { Plate } from './plate';

// Constants
import { LOOK } from '@/views/blog/why-the-first-request-came-back-in-english/constants';

const SIZE = { height: 4.2, width: 5.3 };

const Scene: React.FunctionComponent = () => {
  return (
    <Place look={LOOK} size={SIZE}>
      <Plate />
      <Cards />
    </Place>
  );
};

export { Scene };
