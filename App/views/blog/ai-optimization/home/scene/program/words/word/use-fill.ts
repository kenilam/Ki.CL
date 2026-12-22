import { useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Three
import { Fiber, THREE } from '@/three';

// Constants
import { WORDS } from '@/views/blog/ai-optimization/home/scene/constants';
import * as loop from '@/views/blog/ai-optimization/home/scene/loop';

const HIDDEN = 0.001;

const useFill = ({ program }: Pick<(typeof WORDS)[number], 'program'>) => {
  const node = useRef<THREE.Group>(null);
  const { prefersReducedMotion: still } = useResponsive();
  const order = WORDS.findIndex((word) => {
    return word.program === program;
  });

  Fiber.useFrame(({ clock }) => {
    if (!node.current) {
      return;
    }

    const { fill } = loop.at({ still, time: clock.elapsedTime });
    const own = THREE.MathUtils.clamp(fill * WORDS.length - order, 0, 1);

    node.current.scale.x = Math.max(HIDDEN, own);
    node.current.visible = own > HIDDEN;
  });

  return node;
};

export { useFill };
