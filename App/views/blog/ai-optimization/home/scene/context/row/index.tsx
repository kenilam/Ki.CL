import React from 'react';

// Views
import { GLOSS, useColours, usePlate } from '@/views/blog/context';

// Three
import type { THREE } from '@/three';

// Constants
import {
  EDGE,
  FRONT,
  ROW,
} from '@/views/blog/ai-optimization/home/scene/constants';

type Props = {
  height?: number;
  ref?: React.Ref<THREE.MeshPhysicalMaterial>;
  width: number;
  y: number;
};

const Row: React.FunctionComponent<Props> = ({
  height = ROW.height,
  ref,
  width,
  y,
}) => {
  const geometry = usePlate({ ...ROW, height, width });
  const { lit, mark } = useColours();

  return (
    <mesh geometry={geometry} position={[EDGE + width / 2, y, FRONT]}>
      <meshPhysicalMaterial
        {...GLOSS}
        color={mark}
        emissive={lit}
        emissiveIntensity={0}
        ref={ref}
      />
    </mesh>
  );
};

export { Row };
