import React from 'react';

// Three
import { Drei } from '@/three';

// Partials
import {
  Hose,
  Mounts,
} from '@/views/experiments/factory-arm/home/workspace/stage/scene/arm/context';

// Materials
import { MATERIAL } from '@/views/experiments/factory-arm/home/workspace/stage/scene/materials';

// Constants
import {
  LINK,
  SIDE,
} from '@/views/experiments/factory-arm/home/workspace/context';

const QUARTER = Math.PI / 2;

/** Shoulder gearbox, upper arm and its balancer, in the shoulder's frame. */
const Upper: React.FunctionComponent = () => {
  return (
    <group>
      <mesh
        castShadow
        receiveShadow
        material={MATERIAL.body}
        position-x={0.08}
        rotation-z={QUARTER}
      >
        <cylinderGeometry args={[0.15, 0.15, 0.35, 40]} />
      </mesh>
      <mesh
        castShadow
        receiveShadow
        material={MATERIAL.housing}
        position-x={0.27}
        rotation-z={QUARTER}
      >
        <cylinderGeometry args={[0.09, 0.09, 0.05, 32]} />
      </mesh>

      <Drei.RoundedBox
        castShadow
        receiveShadow
        args={[0.15, 0.2, LINK.upper]}
        material={MATERIAL.body}
        position={[SIDE, 0, LINK.upper / 2]}
        radius={0.045}
      />

      {/* The spring balancer that lets the shoulder hold the arm up. */}
      <mesh
        castShadow
        receiveShadow
        material={MATERIAL.metal}
        position={[SIDE + 0.1, 0.09, LINK.upper * 0.3]}
        rotation-x={QUARTER}
      >
        <cylinderGeometry args={[0.038, 0.038, LINK.upper * 0.5, 20]} />
      </mesh>

      <Hose link='upper' />

      <Mounts link='upper' />
    </group>
  );
};

export { Upper };
