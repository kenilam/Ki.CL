import React from 'react';

// Views
import { GLOSS, useColours, useRim } from '@/views/blog/context';

// Hooks
import { useStencil } from './use-stencil';

const Stencil: React.FunctionComponent = () => {
  const geometry = useStencil();
  const { paper } = useColours();
  const rim = useRim();

  return (
    <mesh castShadow geometry={geometry} receiveShadow>
      <meshPhysicalMaterial onBeforeCompile={rim} {...GLOSS} color={paper} />
    </mesh>
  );
};

export { Stencil };
