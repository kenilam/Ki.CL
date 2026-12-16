import { useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Three
import { Fiber, THREE } from '@/three';

// Constants
import * as loop from '@/views/blog/css-anchor-positioning/home/scene/loop';

const DEPTH = 0.12;
const LIGHT = 0.35;

const usePress = () => {
  const node = useRef<THREE.Group>(null);
  const material = useRef<THREE.MeshPhysicalMaterial>(null);
  const { prefersReducedMotion: still } = useResponsive();

  Fiber.useFrame(({ clock }) => {
    if (!node.current || !material.current) {
      return;
    }

    const { press } = loop.at({ still, time: clock.elapsedTime });

    node.current.position.z = -DEPTH * press;
    material.current.emissiveIntensity = LIGHT * press;
  });

  return { material, node };
};

export { usePress };
