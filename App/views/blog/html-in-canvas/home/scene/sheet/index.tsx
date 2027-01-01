import React from 'react';

// Three
import { THREE } from '@/three';

// Views
import { useColours } from '@/views/blog/context';

// Hooks
import { useSoftBox } from './use-soft-box';
import { useWaves } from './use-waves';
import { useWords } from './use-words';

// Constants
import { CANVAS } from '@/views/blog/html-in-canvas/home/scene/constants';

const SIZE = { ...CANVAS, depth: 0.1, radius: 0.24 };

/** The canvas, with a heading written on it. Matte, so the waves show in soft shading and not in reflections. */
const Sheet: React.FunctionComponent = () => {
  const geometry = useSoftBox(SIZE);
  const waves = useWaves();
  const words = useWords();
  const { lit } = useColours();

  return (
    <mesh castShadow geometry={geometry} receiveShadow>
      <meshStandardMaterial
        color={lit}
        map={words}
        onBeforeCompile={waves}
        roughness={0.7}
      />
      <meshDepthMaterial
        attach='customDepthMaterial'
        depthPacking={THREE.RGBADepthPacking}
        onBeforeCompile={waves}
      />
    </mesh>
  );
};

export { Sheet };
