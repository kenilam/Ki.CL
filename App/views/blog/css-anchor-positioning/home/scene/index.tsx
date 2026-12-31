import React from 'react';

// Views
import { Place } from '@/views/blog/context';

// Partials
import { Dropdown } from './dropdown';
import { Pointer } from './pointer';
import { Trigger } from './trigger';

// Constants
import { LOOK } from '@/views/blog/css-anchor-positioning/constants';

const SIZE = { height: 4, width: 5 };

const Scene: React.FunctionComponent = () => {
  return (
    <Place look={LOOK} size={SIZE}>
      <Trigger />
      <Dropdown />
      <Pointer />
    </Place>
  );
};

export { Scene };
