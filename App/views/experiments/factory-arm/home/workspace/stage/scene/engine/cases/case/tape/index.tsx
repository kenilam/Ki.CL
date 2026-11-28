import React from 'react';

// Three
import { THREE } from '@/three';

// Context
import { useEngineContext } from '@/views/experiments/factory-arm/home/workspace/stage/scene/engine/context';

// Spec
import type { Box } from '@/views/experiments/factory-arm/home/workspace/context';

// Helpers
import { tokenColor } from '@/helper';

const TAPE = 0.06;
const MATERIAL = new THREE.MeshStandardMaterial({
  color: tokenColor('orange-600'),
  roughness: 0.5,
});

type Props = Pick<Box, 'id'>;

const Tape: React.FunctionComponent<Props> = ({ id }) => {
  const { boxes } = useEngineContext();
  const [width, height] = boxes.find((box) => {
    return box.id === id;
  })!.size;

  return (
    <mesh
      castShadow
      material={MATERIAL}
      position-y={height / 2 + 0.001}
      receiveShadow
    >
      <boxGeometry args={[width + 0.002, 0.002, TAPE]} />
    </mesh>
  );
};

export { Tape };
