import React from 'react';

// Hooks
import { useMagnify } from './use-magnify';

// Constants
import { LENS } from '@/views/blog/analytics-in-bigquery/home/scene/constants';

const { bulge, radius } = LENS;

/** The sphere whose cap is as wide as the rim and `bulge` high. */
const SPHERE = (radius ** 2 + bulge ** 2) / (2 * bulge);

const CAP = Math.asin(radius / SPHERE);

// Black, so the light it adds is only what the glass reflects.
const Glass: React.FunctionComponent = () => {
  const { node, onBeforeCompile } = useMagnify();

  return (
    <mesh position-z={bulge - SPHERE} ref={node} rotation-x={Math.PI / 2}>
      <sphereGeometry args={[SPHERE, 64, 24, 0, Math.PI * 2, 0, CAP]} />
      <meshPhysicalMaterial
        clearcoat={1}
        clearcoatRoughness={0.02}
        color='#000000'
        onBeforeCompile={onBeforeCompile}
        premultipliedAlpha
        roughness={0.05}
        transparent
      />
    </mesh>
  );
};

export { Glass };
