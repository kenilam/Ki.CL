import React from 'react';

// Views
import { GLOSS, useColours } from '@/views/blog/context';

// Hooks
import { useSpin } from './use-spin';

// Constants
import { FRONT } from '@/views/blog/ai-optimization/home/scene/constants';

const RING = [0.34, 0.055, 16, 48, Math.PI * 1.5] as const;

const Spinner: React.FunctionComponent = () => {
  const node = useSpin();
  const { accent } = useColours();

  return (
    <mesh position={[0, 0.3, FRONT + RING[1]]} ref={node}>
      <torusGeometry args={RING} />
      <meshPhysicalMaterial {...GLOSS} color={accent} />
    </mesh>
  );
};

export { Spinner };
