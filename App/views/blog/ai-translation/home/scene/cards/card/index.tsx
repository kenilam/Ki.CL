import React from 'react';

// Views
import { GLOSS, useColours, usePlate, useRim } from '@/views/blog/context';

// Hooks
import { useTurn } from './use-turn';

// Partials
import { Lines } from './lines';

// Constants
import {
  CARD,
  type Name,
} from '@/views/blog/ai-translation/home/scene/constants';

type Props = { name: Name };

const Card: React.FunctionComponent<Props> = ({ name }) => {
  const node = useTurn(name);
  const geometry = usePlate(CARD);
  const { paper } = useColours();
  const rim = useRim();

  return (
    <group ref={node}>
      <mesh castShadow geometry={geometry} receiveShadow>
        <meshPhysicalMaterial onBeforeCompile={rim} {...GLOSS} color={paper} />
      </mesh>
      <Lines name={name} />
    </group>
  );
};

export { Card };
