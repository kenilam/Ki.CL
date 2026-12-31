import React from 'react';

// Views
import { Place } from '@/views/blog/context';

// Partials
import { Bars } from './bars';
import { Hexagon } from './hexagon';
import { Lens } from './lens';

// Constants
import { LOOK } from '@/views/blog/analytics-in-bigquery/constants';

const SIZE = { height: 4.4, width: 4.4 };

/** Turned any further, the glass slides off the bars. */
const REACH = 0.5;

const Scene: React.FunctionComponent = () => {
  return (
    <Place look={LOOK} reach={REACH} size={SIZE}>
      <Hexagon />
      <Bars />
      <Lens />
    </Place>
  );
};

export { Scene };
