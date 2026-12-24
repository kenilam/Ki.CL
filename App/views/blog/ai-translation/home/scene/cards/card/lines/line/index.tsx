import React from 'react';

// Views
import { useColours, usePlate } from '@/views/blog/context';

// Constants
import {
  CARD,
  CARDS,
  INSET,
  LINE,
  type Name,
} from '@/views/blog/ai-translation/home/scene/constants';

type Props = { name: Name; row: number };

const Line: React.FunctionComponent<Props> = ({ name, row }) => {
  const { edge, lines } = CARDS[name];
  const width = lines[row];
  const geometry = usePlate({ ...LINE, width });
  const { accent, ink } = useColours();

  return (
    <mesh
      geometry={geometry}
      position={[
        edge * (CARD.width / 2 - INSET - width / 2),
        CARD.height / 2 - INSET - LINE.height / 2 - row * 0.5,
        CARD.depth / 2 + LINE.depth / 2,
      ]}
    >
      <meshBasicMaterial color={row === 0 ? accent : ink} toneMapped={false} />
    </mesh>
  );
};

export { Line };
