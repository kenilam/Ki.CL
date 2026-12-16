import React from 'react';

// Views
import { GLOSS, useColours, usePlate, useRim } from '@/views/blog/context';

const SIZE = { depth: 0.16, height: 3, radius: 0.36, width: 4.4 };

const Sheet: React.FunctionComponent = () => {
  const geometry = usePlate(SIZE);
  const { paper } = useColours();
  const rim = useRim();

  return (
    <mesh castShadow geometry={geometry} receiveShadow>
      <meshPhysicalMaterial onBeforeCompile={rim} {...GLOSS} color={paper} />
    </mesh>
  );
};

export { Sheet };
