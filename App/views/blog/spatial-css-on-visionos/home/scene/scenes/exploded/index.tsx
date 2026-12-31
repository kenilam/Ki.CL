import React from 'react';

// Hooks
import { useSlide } from '@/views/blog/spatial-css-on-visionos/home/scene/use-slide';

// Partials
import { Layers } from '@/views/blog/spatial-css-on-visionos/home/scene/context';

const Exploded: React.FunctionComponent = () => {
  const node = useSlide('exploded');

  return (
    <group ref={node}>
      <Layers />
    </group>
  );
};

export { Exploded };
