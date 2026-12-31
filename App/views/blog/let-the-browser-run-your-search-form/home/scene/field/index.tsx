import React from 'react';

// Views
import { GLOSS, useColours, usePlate } from '@/views/blog/context';

// Constants
import { FRONT } from '@/views/blog/let-the-browser-run-your-search-form/home/scene/constants';

const SIZE = { depth: 0.08, height: 0.46, radius: 0.23, width: 2.1 };

const Field: React.FunctionComponent = () => {
  const geometry = usePlate(SIZE);
  const { mark } = useColours();

  return (
    <mesh castShadow geometry={geometry} position={[0, 0.95, FRONT]}>
      <meshPhysicalMaterial {...GLOSS} color={mark} />
    </mesh>
  );
};

export { Field };
