import React from 'react';

// Views
import { GLOSS, useColours, usePlate, useRim } from '@/views/blog/context';

// Hooks
import { usePress } from './use-press';

// Partials
import { Caret } from './caret';

// Constants
import { TRIGGER } from '@/views/blog/css-anchor-positioning/home/scene/constants';

const LABEL = { depth: 0.04, height: 0.16, radius: 0.08, width: 1.2 };
const FRONT = TRIGGER.depth / 2 + 0.03;

const Trigger: React.FunctionComponent = () => {
  const { material, node } = usePress();
  const geometry = usePlate(TRIGGER);
  const label = usePlate(LABEL);
  const { mark, paper } = useColours();
  const rim = useRim();

  return (
    <group position={[0, TRIGGER.y, 0]}>
      <group ref={node}>
        <mesh castShadow geometry={geometry} receiveShadow>
          <meshPhysicalMaterial
            onBeforeCompile={rim}
            {...GLOSS}
            color={paper}
            emissive='#ffffff'
            emissiveIntensity={0}
            ref={material}
          />
        </mesh>
        <mesh geometry={label} position={[-0.35, 0, FRONT]}>
          <meshPhysicalMaterial {...GLOSS} color={mark} />
        </mesh>
        <Caret at={[0.85, 0, FRONT]} />
      </group>
    </group>
  );
};

export { Trigger };
