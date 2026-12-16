import { useEffect, useMemo } from 'react';

// Three
import { THREE } from '@/three';

const OUTLINE = [
  [0, -1],
  [0.24, -0.78],
  [0.42, -1.16],
  [0.58, -1.09],
  [0.41, -0.72],
  [0.72, -0.72],
];

const useArrow = () => {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();

    shape.moveTo(0, 0);
    OUTLINE.forEach(([x, y]) => {
      shape.lineTo(x, y);
    });
    shape.closePath();

    return new THREE.ExtrudeGeometry(shape, {
      bevelEnabled: true,
      bevelSegments: 6,
      bevelSize: 0.03,
      bevelThickness: 0.03,
      depth: 0.06,
    });
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  return geometry;
};

export { useArrow };
