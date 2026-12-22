import { useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Three
import { Fiber, type THREE } from '@/three';

// Constants
import * as loop from '@/views/blog/ai-optimization/home/scene/loop';

const HIDDEN = 0.001;

const useSweep = () => {
  const node = useRef<THREE.Mesh>(null);
  const { prefersReducedMotion: still } = useResponsive();

  Fiber.useFrame(({ clock }) => {
    if (!node.current) {
      return;
    }

    const { scan, shown } = loop.at({ still, time: clock.elapsedTime });

    node.current.position.y = scan;
    node.current.scale.x = Math.max(HIDDEN, shown);
    node.current.visible = shown > HIDDEN;
  });

  return node;
};

export { useSweep };
