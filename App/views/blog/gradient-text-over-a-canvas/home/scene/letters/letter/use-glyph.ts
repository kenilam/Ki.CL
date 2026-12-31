import { useEffect, useMemo } from 'react';

// Three
import { THREE } from '@/three';

// Shapes
import { SHAPES } from './shapes';

// Constants
import {
  DEPTH,
  type Id,
} from '@/views/blog/gradient-text-over-a-canvas/home/scene/constants';

const useGlyph = ({ id }: { id: Id }) => {
  const geometry = useMemo(() => {
    return new THREE.ExtrudeGeometry(SHAPES[id](), {
      bevelEnabled: true,
      bevelSegments: 8,
      bevelSize: 0.06,
      bevelThickness: 0.06,
      curveSegments: 48,
      depth: DEPTH,
    }).translate(0, 0, -DEPTH / 2);
  }, [id]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  return geometry;
};

export { useGlyph };
