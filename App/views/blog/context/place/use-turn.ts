import { useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';
import { usePointer } from '@/views/blog/context';

// Three
import { Fiber, THREE } from '@/three';

const FOLLOW = { x: 0.35, y: 0.2 };

const RATE = 2.5;

/** `reach` is how far it turns, as a part of the full turn. */
const useTurn = ({ reach }: { reach: number }) => {
  const node = useRef<THREE.Group>(null);
  const { prefersReducedMotion: still } = useResponsive();
  const pointer = usePointer();

  Fiber.useFrame((_, delta) => {
    const rotation = node.current?.rotation;

    if (!rotation || still) {
      return;
    }

    const { x, y } = pointer.current;

    rotation.x = THREE.MathUtils.damp(
      rotation.x,
      y * FOLLOW.y * reach,
      RATE,
      delta
    );
    rotation.y = THREE.MathUtils.damp(
      rotation.y,
      x * FOLLOW.x * reach,
      RATE,
      delta
    );
  });

  return node;
};

export { useTurn };
