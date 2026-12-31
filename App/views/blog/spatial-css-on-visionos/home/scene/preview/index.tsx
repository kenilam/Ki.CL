import React from 'react';

// Views
import { Place } from '@/views/blog/context';

// Partials
import { Layers } from '@/views/blog/spatial-css-on-visionos/home/scene/context';

// Constants
import { LOOK } from '@/views/blog/spatial-css-on-visionos/constants';
import { SIZE } from '@/views/blog/spatial-css-on-visionos/home/context';

/** The first scene on its own, for the blog's list. */
const Preview: React.FunctionComponent = () => {
  return (
    <Place look={LOOK} size={SIZE}>
      <Layers />
    </Place>
  );
};

export { Preview };
