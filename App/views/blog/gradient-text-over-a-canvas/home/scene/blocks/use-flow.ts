import { useEffect, useMemo, useRef } from 'react';

// Libraries
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

// Hooks
import { useResponsive } from 'design/hooks';

// Three
import { Fiber, THREE } from '@/three';

// Constants
import { BLOCKS, CLIMB } from './constants';

const SPEED = 0.05;
const TURN = 0.35;

/** The blocks climb and turn, growing in at the bottom and out at the top. */
const useFlow = () => {
  const node = useRef<THREE.InstancedMesh>(null);
  const { prefersReducedMotion: still } = useResponsive();

  const geometry = useMemo(() => {
    return new RoundedBoxGeometry(1, 1, 1, 4, 0.18);
  }, []);
  const dummy = useMemo(() => {
    return new THREE.Object3D();
  }, []);

  Fiber.useFrame(({ clock }) => {
    const { current } = node;

    if (!current) {
      return;
    }

    const time = still ? 0 : clock.elapsedTime;

    BLOCKS.forEach(({ size, start, x, z }, index) => {
      const climbed = (start + time * SPEED) % 1;
      const turn = start * Math.PI * 2 + time * TURN;

      dummy.position.set(x, (climbed - 0.5) * CLIMB, z);
      dummy.rotation.set(turn, turn * 0.7, 0);
      dummy.scale.setScalar(
        size * Math.max(0.001, Math.min(1, Math.sin(climbed * Math.PI) * 3))
      );
      dummy.updateMatrix();
      current.setMatrixAt(index, dummy.matrix);
    });

    current.instanceMatrix.needsUpdate = true;
  });

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  return { geometry, node };
};

export { useFlow };
