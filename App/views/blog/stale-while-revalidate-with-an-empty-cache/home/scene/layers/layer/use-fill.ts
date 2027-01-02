import { useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Three
import { Fiber, THREE } from '@/three';

// Constants
import type { LAYERS } from '@/views/blog/stale-while-revalidate-with-an-empty-cache/home/scene/layers/constants';

type Props = Pick<(typeof LAYERS)[number], 'late'>;

/** In seconds: how long a round takes, when in it the cache starts to fill, when it empties, and how long a layer takes. */
const ROUND = 9;
const FILL = 2.5;
const EMPTY = 8;
const TAKES = 0.8;

/** Where the round stands for a visitor who asked for less motion: one layer filled, two empty. */
const HELD = 3.2;

/** How solid an empty layer is. */
const FAINT = 0.3;

const { lerp, smootherstep } = THREE.MathUtils;

/** A layer turns from faint to solid, and the whole stack empties at once. */
const useFill = ({ late }: Props) => {
  const node =
    useRef<THREE.Mesh<THREE.BufferGeometry, THREE.MeshPhysicalMaterial>>(null);
  const { prefersReducedMotion: still } = useResponsive();

  Fiber.useFrame(({ clock }) => {
    const { current } = node;

    if (!current) {
      return;
    }

    const time = still ? HELD : clock.elapsedTime % ROUND;
    const from = FILL + late;
    const full =
      smootherstep(time, from, from + TAKES) -
      smootherstep(time, EMPTY, EMPTY + TAKES);

    current.castShadow = full > 0.5;
    current.material.opacity = lerp(FAINT, 1, full);
  });

  return node;
};

export { useFill };
