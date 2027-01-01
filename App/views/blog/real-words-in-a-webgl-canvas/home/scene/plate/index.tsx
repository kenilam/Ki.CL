import React from 'react';

// Views
import { GLOSS, useColours, usePlate, useRim } from '@/views/blog/context';

const SIZE = { depth: 0.2, height: 3.1, radius: 0.36, width: 4.2 };

/** The canvas the letter is drawn on. */
const Plate: React.FunctionComponent = () => {
  const geometry = usePlate(SIZE);
  const { mark } = useColours();
  const rim = useRim();

  return (
    <mesh geometry={geometry} position={[0, 0, -0.7]} receiveShadow>
      <meshPhysicalMaterial onBeforeCompile={rim} {...GLOSS} color={mark} />
    </mesh>
  );
};

export { Plate };
