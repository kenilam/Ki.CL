import React from 'react';

// Views
import { useColours, usePlate } from '@/views/blog/context';

// Hooks
import { useTick } from './use-tick';

// Constants
import {
  BOX,
  type ROWS,
} from '@/views/blog/let-the-browser-run-your-search-form/home/scene/constants';

const FACE = { depth: 0.05, height: 0.42, radius: 0.1, width: 0.42 };
const SHORT = { depth: 0.03, height: 0.06, radius: 0.03, width: 0.15 };
const LONG = { ...SHORT, width: 0.27 };

type Props = Pick<(typeof ROWS)[number], 'y'>;

const Tick: React.FunctionComponent<Props> = ({ y }) => {
  const node = useTick({ y });
  const face = usePlate(FACE);
  const short = usePlate(SHORT);
  const long = usePlate(LONG);
  const { accent } = useColours();

  return (
    <group position={[0, 0, BOX.depth / 2 + 0.02]} ref={node}>
      <mesh geometry={face}>
        <meshBasicMaterial color={accent} toneMapped={false} />
      </mesh>
      <mesh
        geometry={short}
        position={[-0.09, -0.03, 0.05]}
        rotation={[0, 0, -Math.PI / 4]}
      >
        <meshBasicMaterial color='#ffffff' />
      </mesh>
      <mesh
        geometry={long}
        position={[0.045, 0.015, 0.05]}
        rotation={[0, 0, Math.PI / 4]}
      >
        <meshBasicMaterial color='#ffffff' />
      </mesh>
    </group>
  );
};

export { Tick };
