import { useRef } from 'react';

// Hooks
import { useResponsive, useTranslation } from 'design/hooks';
import {
  LOOKS,
  ORDER,
  SIZE,
  useSpatialCssOnVisionosHomeContext,
} from '@/views/blog/spatial-css-on-visionos/home/context';

// Views
import { slots } from '@/views/blog/context';

// Three
import { Fiber, THREE } from '@/three';

// Constants
import type { Look } from '@/views/blog/spatial-css-on-visionos/home/context';

const MARGIN = 3;
const RATE = { enter: 3.2, exit: 6 };
const DELAY = 0.4;
const ARRIVED = 0.02;

const useSlide = (look: Look) => {
  const node = useRef<THREE.Group>(null);
  const last = useRef(-1);
  const shown = useRef(false);
  const exit = useRef(1);
  const since = useRef(0);
  const { read } = useSpatialCssOnVisionosHomeContext();
  const { isWider, prefersReducedMotion: still } = useResponsive();
  const { i18n } = useTranslation();

  Fiber.useFrame((state, delta) => {
    const { clock, viewport } = state;
    const group = node.current;

    if (!group) {
      return;
    }

    if (isWider) {
      slots.follow({ dir: i18n.dir(), group, look, size: SIZE, state, still });

      return;
    }

    group.rotation.set(0, 0, 0);
    group.scale.setScalar(1);

    const away =
      (viewport.height * 0.75 + MARGIN) / (group.parent?.scale.y || 1);
    const shot = read();
    const index = ORDER.indexOf(shot);
    const active = LOOKS[shot] === look;

    if (index !== last.current) {
      const forward = index > last.current;

      if (active && !shown.current) {
        group.position.y = forward ? -away : away;
        since.current = clock.elapsedTime;
      }

      if (!active && shown.current) {
        exit.current = forward ? 1 : -1;
      }

      if (!active && last.current === -1) {
        group.position.y = away;
      }

      last.current = index;
      shown.current = active;
    }

    const goal = active ? 0 : exit.current * away;
    const waiting = active && clock.elapsedTime - since.current < DELAY;
    const rate = active ? RATE.enter : RATE.exit;

    if (!waiting) {
      group.position.y = still
        ? goal
        : THREE.MathUtils.damp(group.position.y, goal, rate, delta);
    }

    const travelling = Math.abs(group.position.y - goal) > away * ARRIVED;

    group.visible = active ? !waiting || still : travelling;
  });

  return node;
};

export { useSlide };
