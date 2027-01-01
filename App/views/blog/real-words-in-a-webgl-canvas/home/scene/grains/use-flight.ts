import { useEffect, useMemo, useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Three
import { Fiber, THREE } from '@/three';

// Constants
import { HOMES, OUTER, SPACING } from './constants';

/** In seconds: how long a round takes, and when in it the first grain leaves and the last one is back. */
const ROUND = 14;
const LEAVE = 3;
const RETURN = 9;

/** How long a grain takes to leave or come back, and how much later the far side of the letter starts. */
const TAKES = 1.8;
const SPREAD = 2.4;

/** Where the round stands for a visitor who asked for less motion: half the letter has left. */
const HELD = 5.1;

const SPEED = 0.9;
const TILT = 0.42;

const { smoothstep } = THREE.MathUtils;

/** The letter comes apart from its right side, its grains circle it, and each goes back to its own place. */
const useFlight = () => {
  const node = useRef<THREE.InstancedMesh>(null);
  const { prefersReducedMotion: still } = useResponsive();

  const geometry = useMemo(() => {
    return new THREE.SphereGeometry(SPACING * 0.56, 16, 12);
  }, []);
  const dummy = useMemo(() => {
    return new THREE.Object3D();
  }, []);

  Fiber.useFrame(({ clock }) => {
    const { current } = node;

    if (!current) {
      return;
    }

    const time = still ? HELD : clock.elapsedTime % ROUND;

    HOMES.forEach(({ x, y }, index) => {
      const late = ((OUTER - x) / (OUTER * 2)) * SPREAD;
      const loose =
        smoothstep(time, LEAVE + late, LEAVE + late + TAKES) -
        smoothstep(time, RETURN + late, RETURN + late + TAKES);

      // The golden ratio's fraction spreads neighbours over the ring without a pattern.
      const stray = (index * 0.618) % 1;
      const away = 1.45 + stray * 0.75;
      const angle =
        Math.atan2(y, x) +
        Math.max(0, time - LEAVE - late) * (SPEED / Math.sqrt(away));

      dummy.position.set(
        THREE.MathUtils.lerp(x, Math.cos(angle) * away, loose),
        THREE.MathUtils.lerp(y, Math.sin(angle) * away * TILT, loose),
        THREE.MathUtils.lerp(0, 0.9 - Math.sin(angle) * away * 0.5, loose)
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

export { useFlight };
