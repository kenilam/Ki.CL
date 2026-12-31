import React, { useRef, type PropsWithChildren } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Three
import { Fiber, THREE } from '@/three';

// Views
import { usePointer } from '@/views/blog/context';

const FOLLOW = { x: 0.17, y: 0.1 };

const RATE = 2.5;

const Turn: React.FunctionComponent<PropsWithChildren> = ({ children }) => {
  const node = useRef<THREE.Group>(null);
  const pointer = usePointer();
  const { prefersReducedMotion: still } = useResponsive();

  Fiber.useFrame((_, delta) => {
    const { x, y } = still ? { x: 0, y: 0 } : pointer.current;
    const rotation = node.current?.rotation;

    rotation?.set(
      THREE.MathUtils.damp(rotation.x, y * FOLLOW.y, RATE, delta),
      THREE.MathUtils.damp(rotation.y, x * FOLLOW.x, RATE, delta),
      0
    );
  });

  return <group ref={node}>{children}</group>;
};

export { Turn };
