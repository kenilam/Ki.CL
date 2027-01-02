import React from 'react';

// Views
import { GLOSS, useColours } from '@/views/blog/context';

// Constants
import {
  CARD,
  type LINES,
} from '@/views/blog/why-the-first-request-came-back-in-english/home/scene/cards/constants';

type Props = (typeof LINES)[number];

const THICK = 0.05;

const Line: React.FunctionComponent<Props> = ({ width, y }) => {
  const { mark } = useColours();

  return (
    <mesh
      position={[0, y, CARD.depth / 2 + THICK / 2]}
      rotation={[0, 0, Math.PI / 2]}
    >
      <capsuleGeometry args={[THICK, width, 12, 24]} />
      <meshPhysicalMaterial {...GLOSS} color={mark} />
    </mesh>
  );
};

export { Line };
