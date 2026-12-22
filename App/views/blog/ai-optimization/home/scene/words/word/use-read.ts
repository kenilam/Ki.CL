import { useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Three
import { Fiber, THREE } from '@/three';

// Constants
import type { WORDS } from '@/views/blog/ai-optimization/home/scene/constants';
import * as loop from '@/views/blog/ai-optimization/home/scene/loop';

const LIGHT = 1.6;

const REACH = 0.2;

const useRead = ({ y }: Pick<(typeof WORDS)[number], 'y'>) => {
  const material = useRef<THREE.MeshPhysicalMaterial>(null);
  const { prefersReducedMotion: still } = useResponsive();

  Fiber.useFrame(({ clock }) => {
    if (!material.current) {
      return;
    }

    const { kept, scan } = loop.at({ still, time: clock.elapsedTime });
    const read = THREE.MathUtils.smoothstep(y - scan, 0, REACH);

    material.current.emissiveIntensity = LIGHT * read * kept;
  });

  return material;
};

export { useRead };
