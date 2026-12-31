import { useRef } from 'react';

// Hooks
import { useResponsive, useTranslation } from 'design/hooks';

// Views
import { slots } from '@/views/blog/context';

// Three
import { Fiber, THREE } from '@/three';

// Constants
import { LOOK } from '@/views/blog/let-the-browser-run-your-search-form/constants';

const SIZE = { height: 3.2, width: 4.6 };

const usePlace = () => {
  const node = useRef<THREE.Group>(null);
  const { prefersReducedMotion: still } = useResponsive();
  const { i18n } = useTranslation();

  Fiber.useFrame((state) => {
    const group = node.current;

    if (!group) {
      return;
    }

    slots.follow({
      dir: i18n.dir(),
      group,
      look: LOOK,
      size: SIZE,
      state,
      still,
    });
  });

  return node;
};

export { usePlace };
