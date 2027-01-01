import React from 'react';

// Views
import { GLOSS, useColours, usePlate, useRim } from '@/views/blog/context';

// Constants
import { CANVAS } from '@/views/blog/html-in-canvas/home/scene/constants';

const EDGE = 0.1;

const SIZE = {
  depth: 0.16,
  height: CANVAS.height + EDGE,
  hole: { ...CANVAS, radius: 0.24 },
  radius: 0.34,
  width: CANVAS.width + EDGE,
};

const Frame: React.FunctionComponent = () => {
  const geometry = usePlate(SIZE);
  const { mark } = useColours();
  const rim = useRim();

  return (
    <mesh castShadow geometry={geometry} receiveShadow>
      <meshPhysicalMaterial onBeforeCompile={rim} {...GLOSS} color={mark} />
    </mesh>
  );
};

export { Frame };
