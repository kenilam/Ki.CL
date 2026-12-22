import React, { type PropsWithChildren } from 'react';

// Views
import { GLOSS, useColours, usePlate, useRim } from '@/views/blog/context';

// Constants
import { SHEET } from '@/views/blog/ai-optimization/home/scene/constants';

type Props = PropsWithChildren<{
  at: [number, number, number];
  colour: 'paper' | 'stone';
}>;

const Sheet: React.FunctionComponent<Props> = ({ at, children, colour }) => {
  const geometry = usePlate(SHEET);
  const colours = useColours();
  const rim = useRim();

  return (
    <group position={at}>
      <mesh castShadow geometry={geometry} receiveShadow>
        <meshPhysicalMaterial
          onBeforeCompile={rim}
          {...GLOSS}
          color={colours[colour]}
        />
      </mesh>
      {children}
    </group>
  );
};

export { Sheet };
