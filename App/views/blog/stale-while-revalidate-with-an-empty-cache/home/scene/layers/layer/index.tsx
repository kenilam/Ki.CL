import React from 'react';

// Views
import { GLOSS, useColours } from '@/views/blog/context';

// Hooks
import { useDisc } from './use-disc';
import { useFill } from './use-fill';

// Constants
import {
  DISC,
  type LAYERS,
} from '@/views/blog/stale-while-revalidate-with-an-empty-cache/home/scene/layers/constants';

type Props = (typeof LAYERS)[number];

const Layer: React.FunctionComponent<Props> = ({ late, y }) => {
  const node = useFill({ late });
  const geometry = useDisc();
  const { lit } = useColours();

  return (
    <mesh geometry={geometry} position-y={y} receiveShadow ref={node}>
      <meshPhysicalMaterial {...GLOSS} color={lit} transparent />
    </mesh>
  );
};

export { Layer };
