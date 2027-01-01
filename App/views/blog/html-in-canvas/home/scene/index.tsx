import React from 'react';

// Views
import { Pane, Place } from '@/views/blog/context';

// Partials
import { Words } from './words';

// Constants
import { LOOK } from '@/views/blog/html-in-canvas/constants';

const SIZE = { height: 4.2, width: 5.3 };

const Scene: React.FunctionComponent = () => {
  return (
    <Place look={LOOK} size={SIZE}>
      <group position={[-0.1, -0.12, -0.3]}>
        <Words />
      </group>
      <group position={[0, 0, 0.5]}>
        <Pane kind='glass' />
      </group>
    </Place>
  );
};

export { Scene };
