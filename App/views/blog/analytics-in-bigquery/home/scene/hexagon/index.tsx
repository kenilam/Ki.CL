import React from 'react';

// Views
import { GLOSS, useRim } from '@/views/blog/context';

// Hooks
import { useHexagon } from './use-hexagon';

// Constants
import { COLOURS } from '@/views/blog/analytics-in-bigquery/home/scene/constants';

const Hexagon: React.FunctionComponent = () => {
  const geometry = useHexagon();
  const rim = useRim();

  return (
    <mesh geometry={geometry} receiveShadow>
      <meshPhysicalMaterial
        onBeforeCompile={rim}
        {...GLOSS}
        color={COLOURS.paper}
        emissive={COLOURS.glow}
      />
    </mesh>
  );
};

export { Hexagon };
