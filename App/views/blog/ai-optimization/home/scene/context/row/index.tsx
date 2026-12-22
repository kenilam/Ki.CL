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
  ref?: React.Ref<THREE.Group>;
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
  const { ink } = useColours();

  return (
    <group position={[EDGE, y, FRONT]} ref={ref}>
      <mesh geometry={geometry} position={[width / 2, 0, 0]}>
        <meshPhysicalMaterial {...GLOSS} color={ink} />
      </mesh>
    </group>
  );
};

export { Row };
