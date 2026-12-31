import { useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Three
import { Fiber, type THREE } from '@/three';

// Constants
import { LAYERS } from '@/views/blog/gradient-text-over-a-canvas/home/scene/constants';

const REACH = { x: 0.16, y: 0.12, z: 0.18 };
const SPEED = 0.6;

const useFloat = () => {
  const node = useRef<THREE.Mesh>(null);
  const { prefersReducedMotion: still } = useResponsive();

  Fiber.useFrame(({ clock }) => {
    const time = still ? 0 : clock.elapsedTime * SPEED;

    node.current?.position.set(
      Math.sin(time * 0.7) * REACH.x,
      Math.sin(time) * REACH.y,
      LAYERS.plate + Math.sin(time * 0.5) * REACH.z
    );
  });

  return node;
};

export { useFloat };
