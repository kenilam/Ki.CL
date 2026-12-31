import React from 'react';

// Views
import { GLOSS, useColours, usePlate } from '@/views/blog/context';

// Partials
import { Tick } from './tick';

// Constants
import {
  BOX,
  FRONT,
  LINE,
  ROWS,
  START,
} from '@/views/blog/let-the-browser-run-your-search-form/home/scene/constants';

type Props = Pick<(typeof ROWS)[number], 'y'>;

const Row: React.FunctionComponent<Props> = ({ y }) => {
  const { width } = ROWS.find((row) => {
    return row.y === y;
  })!;
  const box = usePlate(BOX);
  const line = usePlate({ ...LINE, width });
  const { mark } = useColours();

  return (
    <group position={[START, y, FRONT]}>
      <mesh castShadow geometry={box}>
        <meshPhysicalMaterial {...GLOSS} color={mark} />
      </mesh>
      <mesh geometry={line} position={[0.4 + width / 2, 0, 0]}>
        <meshPhysicalMaterial {...GLOSS} color={mark} />
      </mesh>
      <Tick y={y} />
    </group>
  );
};

export { Row };
