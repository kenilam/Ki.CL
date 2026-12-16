import React from 'react';

// Views
import { GLOSS, useColours, useRim } from '@/views/blog/context';

const Spot: React.FunctionComponent = () => {
  const { ink } = useColours();
  const rim = useRim();

  return (
    <mesh position={[0, 0.08, 0]}>
      <sphereGeometry args={[0.11, 32, 32]} />
      <meshPhysicalMaterial onBeforeCompile={rim} {...GLOSS} color={ink} />
    </mesh>
  );
};

export { Spot };
