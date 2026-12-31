import React from 'react';

// Views
import { GLOSS, useColours } from '@/views/blog/context';

// Hooks
import { useFlow } from './use-flow';

// Constants
import { BLOCKS } from './constants';

const Blocks: React.FunctionComponent = () => {
  const { geometry, node } = useFlow();
  const { lit } = useColours();

  return (
    <instancedMesh
      args={[geometry, undefined, BLOCKS.length]}
      castShadow
      frustumCulled={false}
      receiveShadow
      ref={node}
    >
      <meshPhysicalMaterial {...GLOSS} color={lit} />
    </instancedMesh>
  );
};

export { Blocks };
