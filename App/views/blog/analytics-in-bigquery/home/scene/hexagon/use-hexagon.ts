import { useEffect, useMemo } from 'react';

// Three
import { THREE } from '@/three';

// Outline
import { toOutline } from '@/views/blog/analytics-in-bigquery/home/scene/outline';

// Constants
import { HEXAGON } from '@/views/blog/analytics-in-bigquery/home/scene/constants';

const { bevel, corner, depth, radius } = HEXAGON;

const useHexagon = () => {
  const geometry = useMemo(() => {
    const corners = Array.from({ length: 6 }, (_, order) => {
      const angle = (order * Math.PI) / 3;

      return new THREE.Vector2(Math.cos(angle), Math.sin(angle)).multiplyScalar(
        radius
      );
    });

    return new THREE.ExtrudeGeometry(toOutline({ corners, round: corner }), {
      bevelSegments: 6,
      bevelSize: bevel,
      bevelThickness: bevel,
      curveSegments: 16,
      depth,
    }).translate(0, 0, -depth - bevel);
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  return geometry;
};

export { useHexagon };
