import React from 'react';

// Views
import { GLOSS, useColours, usePlate } from '@/views/blog/context';

// Hooks
import { useTurn } from './use-turn';

// Partials
import { Lines } from './lines';

// Constants
import {
  CARD,
  type CARDS,
} from '@/views/blog/why-the-first-request-came-back-in-english/home/scene/cards/constants';

type Props = (typeof CARDS)[number];

const Card: React.FunctionComponent<Props> = ({ late, x }) => {
  const node = useTurn({ late });
  const geometry = usePlate(CARD);
  const { lit } = useColours();

  return (
    <group position={[x, 0, 0.1]} ref={node}>
      <mesh castShadow geometry={geometry} receiveShadow>
        <meshPhysicalMaterial {...GLOSS} color={lit} />
      </mesh>
      <Lines />
    </group>
  );
};

export { Card };
