import React from 'react';

// Views
import { GLOSS, useRim } from '@/views/blog/context';

// Hooks
import { useArrow } from './use-arrow';
import { useGlide } from './use-glide';

const SIZE = 0.7;

const Pointer: React.FunctionComponent = () => {
  const node = useGlide();
  const geometry = useArrow();
  const rim = useRim();

  return (
    <group ref={node}>
      <mesh castShadow geometry={geometry} scale={SIZE}>
        <meshPhysicalMaterial
          onBeforeCompile={rim}
          {...GLOSS}
          color='#ffffff'
          metalness={0.55}
          roughness={0.12}
        />
      </mesh>
    </group>
  );
};

export { Pointer };
