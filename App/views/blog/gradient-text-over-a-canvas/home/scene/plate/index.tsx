import React from 'react';

// Views
import { GLOSS, useColours, usePlate, useRim } from '@/views/blog/context';

// Hooks
import { useFloat } from './use-float';

const SIZE = { depth: 0.2, height: 2.9, radius: 0.36, width: 4 };

const Plate: React.FunctionComponent = () => {
  const node = useFloat();
  const geometry = usePlate(SIZE);
  const { mark } = useColours();
  const rim = useRim();

  return (
    <mesh geometry={geometry} receiveShadow ref={node}>
      <meshPhysicalMaterial onBeforeCompile={rim} {...GLOSS} color={mark} />
    </mesh>
  );
};

export { Plate };
