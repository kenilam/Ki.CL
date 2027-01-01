import React from 'react';

// Views
import { GLOSS, useColours } from '@/views/blog/context';

// Partials
import { Teeth } from './teeth';

// Constants
import { RING, SHAFT } from './constants';

const Key: React.FunctionComponent = () => {
  const { lit } = useColours();

  return (
    <group position={[0, 0.12, 0]}>
      <mesh castShadow position={[RING.x, 0, 0]} receiveShadow>
        <torusGeometry args={[RING.radius, RING.tube, 32, 96]} />
        <meshPhysicalMaterial {...GLOSS} color={lit} />
      </mesh>
      <mesh
        castShadow
        position={[SHAFT.x, 0, 0]}
        receiveShadow
        rotation={[0, 0, Math.PI / 2]}
      >
        <capsuleGeometry args={[SHAFT.radius, SHAFT.length, 16, 32]} />
        <meshPhysicalMaterial {...GLOSS} color={lit} />
      </mesh>
      <Teeth />
    </group>
  );
};

export { Key };
