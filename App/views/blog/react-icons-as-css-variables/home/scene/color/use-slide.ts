import { useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Three
import { Fiber, type THREE } from '@/three';

// Constants
import * as loop from '@/views/blog/react-icons-as-css-variables/home/scene/loop';

const useSlide = () => {
  const node = useRef<THREE.Mesh>(null);
  const { prefersReducedMotion: still } = useResponsive();

  Fiber.useFrame(({ clock }) => {
    if (!node.current) {
      return;
    }

    node.current.position.x = loop.at({ still, time: clock.elapsedTime });
  });

  return node;
};

export { useSlide };
