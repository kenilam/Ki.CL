import React from 'react';

// Views
import { GLOSS, useColours } from '@/views/blog/context';

// Hooks
import { useDisc } from './use-disc';
import { useMove } from './use-move';

// Constants
import type { PLACES } from '@/views/blog/stale-while-revalidate-with-an-empty-cache/home/scene/layers/constants';

type Props = { place: (typeof PLACES)[number] };

const Layer: React.FunctionComponent<Props> = ({ place }) => {
  const node = useMove({ place });
  const geometry = useDisc();
  const { lit } = useColours();

  return (
    <mesh castShadow geometry={geometry} receiveShadow ref={node}>
      <meshPhysicalMaterial {...GLOSS} color={lit} />
    </mesh>
  );
};

export { Layer };
