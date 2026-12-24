import { useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Three
import { Fiber, type THREE } from '@/three';

// Constants
import {
  ICONS,
  NAMES,
  UNIT,
  type Name,
} from '@/views/blog/ai-translation/home/scene/constants';

const DRIFT = { x: 0.08, y: 0.14, z: 0.2 };

const LEAN = { x: 0.12, y: 0.24, z: 0.06 };

/** Each icon drifts at a pace of its own, and no two of its movements share one, so the three never move together. */
const useFloat = (name: Name) => {
  const node = useRef<THREE.Mesh>(null);
  const { prefersReducedMotion: still } = useResponsive();

  Fiber.useFrame(({ clock }) => {
    const [x, y] = ICONS[name].at;
    const order = NAMES.indexOf(name);
    const time = clock.elapsedTime * (0.8 + order * 0.13) + order * 2.1;
    const wave = (pace: number) => {
      return still ? 0 : Math.sin(time * pace);
    };

    node.current?.position.set(
      x * UNIT + wave(0.6) * DRIFT.x,
      y * UNIT + wave(1) * DRIFT.y,
      wave(0.45) * DRIFT.z
    );
    node.current?.rotation.set(
      wave(0.8) * LEAN.x,
      wave(0.5) * LEAN.y,
      wave(0.7) * LEAN.z
    );
  });

  return node;
};

export { useFloat };
