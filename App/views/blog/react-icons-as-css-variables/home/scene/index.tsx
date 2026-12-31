import React from 'react';

// Views
import { Place } from '@/views/blog/context';

// Partials
import { Color } from './color';
import { Stencil } from './stencil';

// Constants
import { LOOK } from '@/views/blog/react-icons-as-css-variables/constants';

const SIZE = { height: 3.2, width: 4.6 };

const Scene: React.FunctionComponent = () => {
  return (
    <Place look={LOOK} size={SIZE}>
      <Color />
      <Stencil />
    </Place>
  );
};

export { Scene };
