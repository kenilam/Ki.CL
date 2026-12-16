import React from 'react';

// Views
import { GLOSS, useColours, usePlate, useRim } from '@/views/blog/context';

// Hooks
import { useOpen } from './use-open';

// Partials
import { Items } from './items';

// Constants
import { DROPDOWN } from '@/views/blog/css-anchor-positioning/home/scene/constants';

const Dropdown: React.FunctionComponent = () => {
  const node = useOpen();
  const geometry = usePlate(DROPDOWN);
  const { paper } = useColours();
  const rim = useRim();

  return (
    <group position={[0, DROPDOWN.y, 0]} ref={node}>
      <group position={[0, -DROPDOWN.height / 2, 0]}>
        <mesh castShadow geometry={geometry} receiveShadow>
          <meshPhysicalMaterial
            onBeforeCompile={rim}
            {...GLOSS}
            color={paper}
          />
        </mesh>
        <Items />
      </group>
    </group>
  );
};

export { Dropdown };
