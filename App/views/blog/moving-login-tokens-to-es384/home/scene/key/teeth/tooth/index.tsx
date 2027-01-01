import React from 'react';

// Views
import { GLOSS, useColours } from '@/views/blog/context';

// Hooks
import { useCut } from './use-cut';

// Constants
import type { TEETH } from '@/views/blog/moving-login-tokens-to-es384/home/scene/key/constants';

type Props = (typeof TEETH)[number] & { index: number };

const WIDTH = 0.17;

const Tooth: React.FunctionComponent<Props> = ({ x, ...cut }) => {
  const node = useCut(cut);
  const { lit } = useColours();

  return (
    <mesh castShadow position-x={x} receiveShadow ref={node}>
      <boxGeometry args={[WIDTH, 1, WIDTH]} />
      <meshPhysicalMaterial {...GLOSS} color={lit} />
    </mesh>
  );
};

export { Tooth };
