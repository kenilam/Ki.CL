import { useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Three
import { Fiber, THREE } from '@/three';

// Pose
import { toPose } from './to-pose';

type Props = Pick<Parameters<typeof toPose>[0], 'place'>;

/** In seconds: how long a round takes. */
const ROUND = 5.6;

/** Where the round stands for a visitor who asked for less motion: the new layer just above the stack. */
const HELD = 3.75;

const useMove = ({ place }: Props) => {
  const node = useRef<THREE.Mesh>(null);
  const { prefersReducedMotion: still } = useResponsive();

  Fiber.useFrame(({ clock }) => {
    const { current } = node;

    if (!current) {
      return;
    }

    const time = still ? HELD : clock.elapsedTime % ROUND;
    const { scale, x, y } = toPose({ place, time });

    current.position.set(x, y, 0);
    current.scale.setScalar(scale);
    current.visible = scale > 0;
  });

  return node;
};

export { useMove };
