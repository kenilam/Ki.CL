import { useRef } from 'react';

// Hooks
import { useResponsive, useTranslation } from 'design/hooks';

// Views
import { slots } from '@/views/blog/context';

// Three
import { Fiber, THREE } from '@/three';

type Props = Pick<Parameters<typeof slots.follow>[0], 'look' | 'size'>;

const usePlace = ({ look, size }: Props) => {
  const node = useRef<THREE.Group>(null);
  const { prefersReducedMotion: still } = useResponsive();
  const { i18n } = useTranslation();

  Fiber.useFrame((state) => {
    const group = node.current;

    if (!group) {
      return;
    }

    slots.follow({ dir: i18n.dir(), group, look, size, state, still });
  });

  return node;
};

export { usePlace };
