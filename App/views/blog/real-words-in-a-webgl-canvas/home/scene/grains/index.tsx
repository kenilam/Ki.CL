import React from 'react';

// Views
import { GLOSS, useColours } from '@/views/blog/context';

// Hooks
import { useFlight } from './use-flight';

// Constants
import { HOMES } from './constants';

const Grains: React.FunctionComponent = () => {
  const { geometry, node } = useFlight();
  const { lit } = useColours();

  return (
    <instancedMesh
      args={[geometry, undefined, HOMES.length]}
      castShadow
      frustumCulled={false}
      receiveShadow
      ref={node}
    >
      <meshPhysicalMaterial {...GLOSS} color={lit} />
    </instancedMesh>
  );
};

export { Grains };
