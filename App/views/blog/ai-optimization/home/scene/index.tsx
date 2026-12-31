import React from 'react';

// Views
import { Place } from '@/views/blog/context';

// Partials
import { Picture } from './picture';
import { Scan } from './scan';
import { Sheet } from './sheet';
import { Words } from './words';

// Constants
import { LOOK } from '@/views/blog/ai-optimization/constants';

const SIZE = { height: 3.6, width: 3 };

const Scene: React.FunctionComponent = () => {
  return (
    <Place look={LOOK} size={SIZE}>
      <Sheet />
      <Picture />
      <Words />
      <Scan />
    </Place>
  );
};

export { Scene };
