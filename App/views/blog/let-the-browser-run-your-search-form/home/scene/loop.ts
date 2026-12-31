// Three
import { THREE } from '@/three';

const LENGTH = 6.4;

const HELD = 3.5;

const RESET = 5;

/** How far a box is ticked, from 0 to 1. Every box clears together, as a reset does. */
const at = ({
  still,
  ticked,
  time,
}: {
  still: boolean;
  ticked: number;
  time: number;
}) => {
  const now = still ? HELD : time % LENGTH;

  return (
    THREE.MathUtils.smootherstep(now, ticked, ticked + 0.3) -
    THREE.MathUtils.smootherstep(now, RESET, RESET + 0.3)
  );
};

export { at };
