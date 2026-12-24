// Three
import { THREE } from '@/three';

// Constants
import { NAMES, type Name } from './constants';

const TURN = 2.8;

const MOVE = 1.2;

const STEP = { x: 0.32, y: 0.3, z: -0.55 };

const ASIDE = 1.7;

/** Where a card is in the pile. The front one leaves to the side and goes to the back while the others come forward. */
const at = ({
  name,
  still,
  time,
}: {
  name: Name;
  still: boolean;
  time: number;
}) => {
  const now = still ? 0 : time;
  const turn = Math.floor(now / TURN);
  const place =
    (((NAMES.indexOf(name) - turn) % NAMES.length) + NAMES.length) %
    NAMES.length;
  const moved = THREE.MathUtils.smootherstep(now % TURN, TURN - MOVE, TURN);
  const last = NAMES.length - 1;
  const depth = place === 0 ? moved * last : place - moved;
  const aside = place === 0 ? Math.sin(moved * Math.PI) * ASIDE : 0;

  return [
    (depth - last / 2) * STEP.x + aside,
    (depth - last / 2) * STEP.y,
    depth * STEP.z,
  ] as const;
};

export { at };
