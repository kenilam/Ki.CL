import React from 'react';

// Views
import { Pane } from '@/views/blog/context';

// Hooks
import { useSlide } from '@/views/blog/spatial-css-on-visionos/home/scene/use-slide';

// Partials
import { Ball } from '@/views/blog/spatial-css-on-visionos/home/scene/context';

const Model: React.FunctionComponent = () => {
  const node = useSlide('model');

  return (
    <group ref={node}>
      <group position={[0.5, -0.2, -1.3]} scale={1.1}>
        <Ball kind='satin' />
      </group>
      <group position={[0, 0, 0]}>
        <Pane kind='glass' />
      </group>
    </group>
  );
};

export { Model };
