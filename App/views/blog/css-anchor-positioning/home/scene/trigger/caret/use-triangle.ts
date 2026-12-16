import { useEffect, useMemo } from 'react';

// Three
import { THREE } from '@/three';

const SIZE = { depth: 0.04, height: 0.17, radius: 0.03, width: 0.24 };

const CORNERS = [
  new THREE.Vector2(-SIZE.width / 2, SIZE.height / 2),
  new THREE.Vector2(SIZE.width / 2, SIZE.height / 2),
  new THREE.Vector2(0, -SIZE.height / 2),
];

const toward = (from: THREE.Vector2, to: THREE.Vector2) => {
  return from.clone().add(to.clone().sub(from).setLength(SIZE.radius));
};

const useTriangle = () => {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    const start = toward(CORNERS[0], CORNERS[1]);

    shape.moveTo(start.x, start.y);
    CORNERS.forEach((previous, index) => {
      const next = CORNERS[(index + 1) % CORNERS.length];
      const after = CORNERS[(index + 2) % CORNERS.length];
      const into = toward(next, previous);
      const out = toward(next, after);

      shape.lineTo(into.x, into.y);
      shape.quadraticCurveTo(next.x, next.y, out.x, out.y);
    });

    const triangle = new THREE.ExtrudeGeometry(shape, {
      bevelEnabled: true,
      bevelSegments: 8,
      bevelSize: SIZE.depth * 0.45,
      bevelThickness: SIZE.depth * 0.45,
      curveSegments: 16,
      depth: SIZE.depth * 0.1,
    });

    triangle.center();

    return triangle;
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  return geometry;
};

export { useTriangle };
