import { useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Three
import { Fiber, THREE } from '@/three';

type Props = { from: number; index: number; to: number };

/** In seconds: how long a round takes, when in it the key is cut again and cut back, and how long each tooth takes. */
const ROUND = 9;
const CUT = 2;
const BACK = 6.5;
const TAKES = 0.9;

/** How much later each tooth starts than the one before it. */
const LATER = 0.16;

/** Where the round stands for a visitor who asked for less motion: the new cut. */
const HELD = 5;

const { lerp, smootherstep } = THREE.MathUtils;

/** A tooth pulls in to the shaft, then comes out at its new length. */
const useCut = ({ from, index, to }: Props) => {
  const node = useRef<THREE.Mesh>(null);
  const { prefersReducedMotion: still } = useResponsive();

  Fiber.useFrame(({ clock }) => {
    const { current } = node;

    if (!current) {
      return;
    }

    const time = still ? HELD : clock.elapsedTime % ROUND;
    const late = index * LATER;
    const cut =
      smootherstep(time, CUT + late, CUT + late + TAKES) -
      smootherstep(time, BACK + late, BACK + late + TAKES);
    const length = lerp(from, to, cut) * (1 - Math.sin(cut * Math.PI) * 0.85);

    current.scale.y = length;
    current.position.y = -length / 2;
  });

  return node;
};

export { useCut };
