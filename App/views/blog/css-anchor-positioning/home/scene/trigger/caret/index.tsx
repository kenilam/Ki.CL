import React from 'react';

// Views
import { GLOSS, useColours } from '@/views/blog/context';

// Hooks
import { useTriangle } from './use-triangle';

type Props = { at: [number, number, number] };

const Caret: React.FunctionComponent<Props> = ({ at }) => {
  const geometry = useTriangle();
  const { mark } = useColours();

  return (
    <mesh geometry={geometry} position={at}>
      <meshPhysicalMaterial {...GLOSS} color={mark} />
    </mesh>
  );
};

export { Caret };
