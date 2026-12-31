import React, { useMemo } from 'react';

// Three
import { THREE } from '@/three';

// Views
import { GLOSS, useRim } from '@/views/blog/context';

// Constants
import {
  COLOURS,
  LENS,
} from '@/views/blog/analytics-in-bigquery/home/scene/constants';

/** The handle widens from the `neck`, at the frame, to the `end`. */
const HANDLE = { end: 0.12, length: 1, neck: 0.09, round: 0.04 };

const Handle: React.FunctionComponent = () => {
  const profile = useMemo(() => {
    const { end, length, neck, round } = HANDLE;

    return new THREE.Path()
      .moveTo(neck, 0)
      .lineTo(end, length - round)
      .quadraticCurveTo(end, length, end - round, length)
      .lineTo(0, length)
      .getPoints(12);
  }, []);
  const rim = useRim();

  return (
    <mesh castShadow position-x={LENS.outer + 0.08} rotation-z={-Math.PI / 2}>
      <latheGeometry args={[profile, 48]} />
      <meshPhysicalMaterial
        onBeforeCompile={rim}
        {...GLOSS}
        color={COLOURS.ink}
      />
    </mesh>
  );
};

export { Handle };
