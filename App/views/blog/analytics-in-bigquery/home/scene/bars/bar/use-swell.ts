import { useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Three
import { Fiber, type THREE } from '@/three';

// Constants
import {
  BAR,
  NAMES,
  ROWS,
  type Name,
} from '@/views/blog/analytics-in-bigquery/home/scene/constants';

const SWELL = 0.08;

const FLOOR = -1.15;

/** Each bar grows and shrinks a little from the floor, one after another. */
const useSwell = (name: Name) => {
  const node = useRef<THREE.Mesh>(null);
  const { prefersReducedMotion: still } = useResponsive();

  Fiber.useFrame(({ clock }) => {
    const order = NAMES.indexOf(name);
    const wave = still ? 0 : Math.sin(clock.elapsedTime * 0.9 - order * 0.7);
    const scale = 1 + wave * SWELL;

    node.current?.scale.setY(scale);
    node.current?.position.set(
      (order - (NAMES.length - 1) / 2) * (BAR.width + BAR.gap),
      FLOOR + (ROWS[name] * BAR.height * scale) / 2,
      BAR.width / 2
    );
  });

  return node;
};

export { useSwell };
