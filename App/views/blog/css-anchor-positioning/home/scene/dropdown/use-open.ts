import { useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Three
import { Fiber, THREE } from '@/three';

// Constants
import * as loop from '@/views/blog/css-anchor-positioning/home/scene/loop';

const CLOSED = 0.001;

const useOpen = () => {
  const node = useRef<THREE.Group>(null);
  const { prefersReducedMotion: still } = useResponsive();

  Fiber.useFrame(({ clock }) => {
    if (!node.current) {
      return;
    }

    const { open } = loop.at({ still, time: clock.elapsedTime });

    node.current.visible = open > CLOSED;
    node.current.scale.set(0.94 + 0.06 * open, Math.max(CLOSED, open), 1);
  });

  return node;
};

export { useOpen };
