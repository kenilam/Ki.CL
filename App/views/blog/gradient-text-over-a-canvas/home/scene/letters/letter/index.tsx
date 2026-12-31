import React from 'react';

// Views
import { GLOSS, useColours } from '@/views/blog/context';

// Hooks
import { useGlyph } from './use-glyph';
import { useGradient } from './use-gradient';

// Constants
import {
  LAYERS,
  LETTERS,
  type Id,
} from '@/views/blog/gradient-text-over-a-canvas/home/scene/constants';

type Props = { id: Id };

const Letter: React.FunctionComponent<Props> = ({ id }) => {
  const geometry = useGlyph({ id });
  const gradient = useGradient({ id });
  const { paper } = useColours();

  return (
    <mesh
      castShadow
      geometry={geometry}
      position={[LETTERS[id], 0, LAYERS.letters]}
      receiveShadow
    >
      <meshPhysicalMaterial
        onBeforeCompile={gradient}
        {...GLOSS}
        color={paper}
      />
    </mesh>
  );
};

export { Letter };
