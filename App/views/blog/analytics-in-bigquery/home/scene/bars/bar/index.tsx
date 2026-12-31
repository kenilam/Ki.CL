import React from 'react';

// Three
import { Drei, THREE } from '@/three';

// Views
import { GLOSS, useRim } from '@/views/blog/context';

// Hooks
import { useSwell } from './use-swell';

// Constants
import {
  BAR,
  COLOURS,
  ROWS,
  type Name,
} from '@/views/blog/analytics-in-bigquery/home/scene/constants';

type Props = { name: Name };

// The front casts the shadow. By default the back does, and it lies on the hexagon, so the shadow began away from the bar.
const Bar: React.FunctionComponent<Props> = ({ name }) => {
  const node = useSwell(name);
  const rim = useRim();

  return (
    <Drei.RoundedBox
      args={[BAR.width, ROWS[name] * BAR.height, BAR.width]}
      castShadow
      radius={BAR.radius}
      receiveShadow
      ref={node}
      smoothness={6}
    >
      <meshPhysicalMaterial
        onBeforeCompile={rim}
        {...GLOSS}
        color={COLOURS.ink}
        shadowSide={THREE.FrontSide}
      />
    </Drei.RoundedBox>
  );
};

export { Bar };
