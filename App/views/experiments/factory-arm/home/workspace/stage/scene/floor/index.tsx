import React from 'react';

// Physics
import { CuboidCollider, RigidBody } from '@react-three/rapier';

// Three
import { Fiber } from '@/three';

// Context
import { useSelectionContext } from '@/views/experiments/factory-arm/home/workspace/selection-context';

// Constants
import { DRAG } from '@/views/experiments/factory-arm/home/engine/layout';

// Helpers
import { tokenColor } from '@/helper';

const SIZE = 10;

/** The cell floor: what a dropped case lands on. Clicking it lets go of the selected obstacle. */
const Floor: React.FunctionComponent = () => {
  const { select } = useSelectionContext();

  const release = (event: Fiber.ThreeEvent<MouseEvent>) => {
    if (event.delta <= DRAG) {
      select(null);
    }
  };

  return (
    <RigidBody type='fixed' colliders={false}>
      <CuboidCollider
        args={[SIZE / 2, 0.05, SIZE / 2]}
        position={[0, -0.05, 0]}
      />
      <mesh onClick={release} receiveShadow rotation-x={-Math.PI / 2}>
        <planeGeometry args={[SIZE, SIZE]} />
        <meshStandardMaterial color={tokenColor('black-50')} />
      </mesh>
    </RigidBody>
  );
};

export { Floor };
