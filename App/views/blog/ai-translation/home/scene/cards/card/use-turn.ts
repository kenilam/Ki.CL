import { useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Three
import { Fiber, type THREE } from '@/three';

// Constants
import type { Name } from '@/views/blog/ai-translation/home/scene/constants';
import * as loop from '@/views/blog/ai-translation/home/scene/loop';

const useTurn = (name: Name) => {
  const node = useRef<THREE.Group>(null);
  const { prefersReducedMotion: still } = useResponsive();

  Fiber.useFrame(({ clock }) => {
    node.current?.position.set(
      ...loop.at({ name, still, time: clock.elapsedTime })
    );
  });

  return node;
};

export { useTurn };
