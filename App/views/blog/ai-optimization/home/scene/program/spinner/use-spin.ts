import { useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Three
import { Fiber, type THREE } from '@/three';

// Constants
import * as loop from '@/views/blog/ai-optimization/home/scene/loop';

const HIDDEN = 0.001;

const SPEED = 4;

const useSpin = () => {
  const node = useRef<THREE.Mesh>(null);
  const { prefersReducedMotion: still } = useResponsive();

  Fiber.useFrame(({ clock }) => {
    if (!node.current) {
      return;
    }

    const { wait } = loop.at({ still, time: clock.elapsedTime });

    node.current.rotation.z = -clock.elapsedTime * SPEED;
    node.current.scale.setScalar(Math.max(HIDDEN, wait));
    node.current.visible = wait > HIDDEN;
  });

  return node;
};

export { useSpin };
