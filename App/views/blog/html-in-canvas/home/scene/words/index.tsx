import React from 'react';

// Three
import { THREE } from '@/three';

// Views
import { useColours } from '@/views/blog/context';

// Hooks
import { useWords } from './use-words';

// Constants
import { BOX } from './constants';

const WIDTH = 3.5;
const HEIGHT = (WIDTH * BOX.height) / BOX.width;

/** One picture of the words, drawn again and again behind itself, makes solid letters. */
const LAYERS = 16;
const DEPTH = 0.16;

const Words: React.FunctionComponent = () => {
  const texture = useWords();
  const { lit, mark } = useColours();

  return Array.from({ length: LAYERS }, (_, layer) => {
    const front = layer === LAYERS - 1;

    return (
      <mesh key={layer} position={[0, 0, (layer / LAYERS) * DEPTH]}>
        <planeGeometry args={[WIDTH, HEIGHT]} />
        <meshStandardMaterial
          alphaMap={texture}
          alphaTest={0.5}
          alphaToCoverage
          color={front ? lit : mark}
          roughness={0.5}
          side={THREE.DoubleSide}
        />
      </mesh>
    );
  });
};

export { Words };
