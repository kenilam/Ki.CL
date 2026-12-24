// Three
import { THREE } from '@/three';

// Constants
import { TICK } from '@/views/blog/react-icons-as-css-variables/home/scene/constants';

const { corners, half } = TICK;

/** Both strokes run at 45 degrees, so the bend's corners sit straight above and below it. */
const BEND = half * Math.SQRT2;

const QUARTER = Math.PI / 4;

const path = () => {
  const [bendX, bendY] = corners.bend;
  const tick = new THREE.Path();

  tick.absarc(...corners.start, half, QUARTER * 5, QUARTER, true);
  tick.lineTo(bendX, bendY + BEND);
  tick.absarc(...corners.end, half, QUARTER * 3, -QUARTER, true);
  tick.lineTo(bendX, bendY - BEND);
  tick.closePath();

  return tick;
};

export { path };
