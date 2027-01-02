import { useEffect, useMemo } from 'react';

// Three
import { THREE } from '@/three';

// Constants
import { DISC } from '@/views/blog/stale-while-revalidate-with-an-empty-cache/home/scene/layers/constants';

const { corner, height, radius } = DISC;

const SEGMENTS = 96;

/** The outline of one half, from the middle of the bottom to the middle of the top. */
const toProfile = () => {
  const side = new THREE.Path();

  side.moveTo(0, -height / 2);
  side.lineTo(radius - corner, -height / 2);
  side.absarc(radius - corner, corner - height / 2, corner, -Math.PI / 2, 0);
  side.absarc(radius - corner, height / 2 - corner, corner, 0, Math.PI / 2);
  side.lineTo(0, height / 2);

  return side.getPoints(8);
};

const useDisc = () => {
  const geometry = useMemo(() => {
    return new THREE.LatheGeometry(toProfile(), SEGMENTS);
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  return geometry;
};

export { useDisc };
