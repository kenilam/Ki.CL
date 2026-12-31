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

const { outer } = LENS;

const DEPTH = 0.17;

const BEVEL = 0.02;

/** Each corner's distance out from the frame, and its angle round it from the handle. */
const CORNERS = [
  [0, -0.3],
  [0.055, -0.28],
  [0.1, -0.13],
  [0.1, 0.13],
  [0.055, 0.28],
  [0, 0.3],
] as const;

const Bracket: React.FunctionComponent = () => {
  const shape = useMemo(() => {
    const corners = CORNERS.map(([out, angle]) => {
      return new THREE.Vector2(Math.cos(angle), Math.sin(angle)).multiplyScalar(
        outer + out
      );
    });

    return toOutline({ corners, round: 0.03 });
  }, []);
  const rim = useRim();

  return (
    <mesh castShadow position-z={-DEPTH / 2}>
      <extrudeGeometry
        args={[
          shape,
          {
            bevelSegments: 4,
            bevelSize: BEVEL,
            bevelThickness: BEVEL,
            depth: DEPTH,
          },
        ]}
      />
      <meshPhysicalMaterial
        onBeforeCompile={rim}
        {...GLOSS}
        color={COLOURS.ink}
      />
    </mesh>
  );
};

export { Bracket };
