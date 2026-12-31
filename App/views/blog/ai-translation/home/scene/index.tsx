import React from 'react';

// Views
import { Place } from '@/views/blog/context';

// Partials
import { Icons } from './icons';

// Constants
import { LOOK } from '@/views/blog/ai-translation/constants';

const SIZE = { height: 4.4, width: 4.4 };

const Scene: React.FunctionComponent = () => {
  return (
    <Place look={LOOK} size={SIZE}>
      <Icons />
    </Place>
  );
};

export { Scene };
