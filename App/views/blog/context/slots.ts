// Three
import { Fiber, THREE } from '@/three';

// Constants
import { SIDES, TILT, YAW } from './constants';

type Props = {
  dir: keyof typeof SIDES;
  group: THREE.Group;
  look: string;
  size: { height: number; width: number };
  state: Fiber.RootState;
  still: boolean;
};

const nearest = ({ height, look }: { height: number; look: string }) => {
  const slots = document.querySelectorAll<HTMLElement>(`[data-look="${look}"]`);
  let best: DOMRect | null = null;

  slots.forEach((slot) => {
    const box = slot.getBoundingClientRect();
    const showing = box.bottom > 0 && box.top < height;
    const closer =
      !best ||
      Math.abs(box.top + box.height / 2 - height / 2) <
        Math.abs(best.top + best.height / 2 - height / 2);

    if (showing && closer) {
      best = box;
    }
  });

  return best as DOMRect | null;
};

const follow = ({ dir, group, look, size: scene, state, still }: Props) => {
  const { clock, size, viewport } = state;
  const box = nearest({ height: size.height, look });

  group.visible = Boolean(box);

  if (!box) {
    return;
  }

  const sway = still ? 0 : Math.sin(clock.elapsedTime * 0.3) * 0.08;

  group.position.set(
    (box.left + box.width / 2 - size.width / 2) / viewport.factor,
    (size.height / 2 - box.top - box.height / 2) / viewport.factor,
    0
  );
  group.rotation.set(TILT, SIDES[dir] * (YAW + sway), 0);
  group.scale.setScalar(
    Math.min(
      box.width / viewport.factor / scene.width,
      box.height / viewport.factor / scene.height
    )
  );
};

export { follow };
