import { useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Three
import { Fiber, THREE } from '@/three';

// Constants
import {
  BAR,
  LENS,
} from '@/views/blog/analytics-in-bigquery/home/scene/constants';

/** The spots on the bars the glass stops to look at, in order, and then again from the first. */
const STOPS = [
  [-0.05, 0.05],
  [-0.95, -0.35],
  [-0.4, 0.55],
  [0.6, -0.35],
  [0.3, 0.3],
  [0.8, 0.1],
] as const;

/** Seconds at each stop, the way there included, and the part of it spent moving. */
const PACE = { moving: 0.55, stop: 2.4 };

const DRIFT = 0.05;

const LEAN = 0.16;

/** After the scene has its place, which with reduced motion is set in the only frame drawn, and before the glass takes its picture. */
const PRIORITY = 0.25;

const toStop = (order: number) => {
  return STOPS[order % STOPS.length];
};

/** The glass goes from stop to stop and lingers at each, like someone looking for something. It leans into the way it moves. */
const useSearch = () => {
  const lens = useRef<THREE.Group>(null);
  const { prefersReducedMotion: still } = useResponsive();

  Fiber.useFrame(({ camera, clock }) => {
    const time = still ? 0 : clock.elapsedTime;
    const order = Math.floor(time / PACE.stop);
    const part = (time / PACE.stop - order) / PACE.moving;
    const at = THREE.MathUtils.smootherstep(part, 0, 1);
    const speed = Math.sin(at * Math.PI);
    const [fromX, fromY] = toStop(order);
    const [toX, toY] = still ? toStop(order) : toStop(order + 1);

    // The scene before it turns to the pointer, so turning it slides the glass over the bars.
    const scene = lens.current?.parent?.parent;

    if (!scene) {
      return;
    }

    scene.updateWorldMatrix(true, false);

    const eye = scene.worldToLocal(camera.position.clone());

    const spot = new THREE.Vector3(
      THREE.MathUtils.lerp(fromX, toX, at) + Math.sin(time * 1.1) * DRIFT,
      THREE.MathUtils.lerp(fromY, toY, at) + Math.sin(time * 1.7) * DRIFT,
      BAR.width
    );

    // On the line from the camera to the spot, so the glass covers it.
    lens.current?.position.copy(
      spot.lerp(eye, (LENS.height - spot.z) / (eye.z - spot.z))
    );
    lens.current?.rotation.set(
      (fromY - toY) * speed * LEAN,
      (toX - fromX) * speed * LEAN,
      (fromX - toX) * speed * LEAN
    );
  }, PRIORITY);

  return lens;
};

export { useSearch };
