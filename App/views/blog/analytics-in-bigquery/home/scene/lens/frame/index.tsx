import React, { useMemo } from 'react';

// Three
import { THREE } from '@/three';

// Views
import { GLOSS, useRim } from '@/views/blog/context';

// Outline
import { toOutline } from '@/views/blog/analytics-in-bigquery/home/scene/outline';

// Constants
import {
  COLOURS,
  LENS,
} from '@/views/blog/analytics-in-bigquery/home/scene/constants';

const { depth, outer, radius } = LENS;

/** How far the wall opens out from the glass to its front and back edges. */
const FLARE = 0.04;

// The profile runs up the outside first, since a lathe faces its surface by the order of its points.
const Frame: React.FunctionComponent = () => {
  const profile = useMemo(() => {
    const corners = [
      new THREE.Vector2(outer, -depth / 2),
      new THREE.Vector2(outer, depth / 2),
      new THREE.Vector2(radius + FLARE, depth / 2),
      new THREE.Vector2(radius, 0),
      new THREE.Vector2(radius + FLARE, -depth / 2),
    ];

    return toOutline({ corners, round: 0.025 }).getPoints(8);
  }, []);
  const rim = useRim();

  return (
    <mesh castShadow rotation-x={Math.PI / 2}>
      <latheGeometry args={[profile, 128]} />
      <meshPhysicalMaterial
        onBeforeCompile={rim}
        {...GLOSS}
        color={COLOURS.ink}
      />
    </mesh>
  );
};

export { Frame };
