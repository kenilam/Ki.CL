import React from 'react';

// Hooks
import { useSlide } from '@/views/blog/spatial-css-on-visionos/home/stage/scene/use-slide';

// Partials
import {
  Desk,
  Frame,
  Lamp,
  Mug,
} from '@/views/blog/spatial-css-on-visionos/home/stage/scene/context';

const Portal: React.FunctionComponent = () => {
  const node = useSlide('portal');

  return (
    <group ref={node}>
      <group position={[0, -0.95, -0.1]}>
        <Desk />
      </group>
      <group position={[-0.95, -0.84, -0.4]}>
        <Lamp />
      </group>
      <group position={[0.95, -0.84, 0.25]}>
        <Mug />
      </group>
      <group position={[0, -0.1, 1.1]} scale={1.5}>
        <Frame />
      </group>
    </group>
  );
};

export { Portal };
