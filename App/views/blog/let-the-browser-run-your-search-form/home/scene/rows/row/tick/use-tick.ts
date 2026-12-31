import { useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Three
import { Fiber, type THREE } from '@/three';

// Constants
import { ROWS } from '@/views/blog/let-the-browser-run-your-search-form/home/scene/constants';
import * as loop from '@/views/blog/let-the-browser-run-your-search-form/home/scene/loop';

const useTick = ({ y }: Pick<(typeof ROWS)[number], 'y'>) => {
  const node = useRef<THREE.Group>(null);
  const { prefersReducedMotion: still } = useResponsive();
  const { ticked } = ROWS.find((row) => {
    return row.y === y;
  })!;

  Fiber.useFrame(({ clock }) => {
    if (!node.current) {
      return;
    }

    const shown = loop.at({ still, ticked, time: clock.elapsedTime });

    node.current.visible = shown > 0;
    node.current.scale.setScalar(Math.max(shown, 0.001));
  });

  return node;
};

export { useTick };
