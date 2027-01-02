import { useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Three
import { Fiber, THREE } from '@/three';

// Constants
import type { CARDS } from '@/views/blog/why-the-first-request-came-back-in-english/home/scene/cards/constants';

type Props = Pick<(typeof CARDS)[number], 'late'>;

/** In seconds: how long a round takes, when in it the cards turn over and back, and how long a turn takes. */
const ROUND = 10;
const OVER = 1.5;
const BACK = 7.5;
const TAKES = 1.1;

/** Where the round stands for a visitor who asked for less motion: every card turned but the first. */
const HELD = 3;

const { smootherstep } = THREE.MathUtils;

/** A card shows its blank back, turns to its writing, and all of them turn back together. */
const useTurn = ({ late }: Props) => {
  const node = useRef<THREE.Group>(null);
  const { prefersReducedMotion: still } = useResponsive();

  Fiber.useFrame(({ clock }) => {
    const { current } = node;

    if (!current) {
      return;
    }

    const time = still ? HELD : clock.elapsedTime % ROUND;
    const over = OVER + late;
    const turned =
      smootherstep(time, over, over + TAKES) +
      smootherstep(time, BACK, BACK + TAKES);

    current.rotation.y = Math.PI * (1 + turned);
  });

  return node;
};

export { useTurn };
