import { useEffect, useMemo } from 'react';

// Views
import { roundedRect } from '@/views/blog/context';

// Three
import { THREE } from '@/three';

// Shapes
import * as tick from './tick';

// Constants
import { PLATE } from '@/views/blog/react-icons-as-css-variables/home/scene/constants';

const useStencil = () => {
  const geometry = useMemo(() => {
    const { depth, height, radius, width } = PLATE;
    const shape = roundedRect(new THREE.Shape(), width, height, radius);

    shape.holes.push(tick.path());

    const stencil = new THREE.ExtrudeGeometry(shape, {
      bevelEnabled: true,
      bevelSegments: 8,
      bevelSize: depth * 0.2,
      bevelThickness: depth * 0.45,
      curveSegments: 32,
      depth: depth * 0.1,
    });

    stencil.center();

    return stencil;
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  return geometry;
};

export { useStencil };
