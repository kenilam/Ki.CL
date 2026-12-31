import React from 'react';

// Views
import { GLOSS, useColours, usePlate } from '@/views/blog/context';

// Constants
import {
  DROPDOWN,
  EDGE,
} from '@/views/blog/css-anchor-positioning/home/scene/constants';
import { ROWS } from '@/views/blog/css-anchor-positioning/home/scene/dropdown/items/constants';

type Props = Pick<(typeof ROWS)[number], 'y'>;

const INSET = 0.35;
const SIZE = { depth: 0.04, height: 0.16, radius: 0.08 };

const Item: React.FunctionComponent<Props> = ({ y }) => {
  const { width } = ROWS.find((row) => {
    return row.y === y;
  }) ?? { width: 0 };
  const geometry = usePlate({ ...SIZE, width });
  const { mark } = useColours();

  return (
    <mesh
      geometry={geometry}
      position={[EDGE + INSET + width / 2, y, DROPDOWN.depth / 2 + 0.03]}
    >
      <meshPhysicalMaterial {...GLOSS} color={mark} />
    </mesh>
  );
};

export { Item };
