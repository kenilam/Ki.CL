// Three
import { THREE } from '@/three';

// Constants
import {
  PLACES,
  STEP,
} from '@/views/blog/stale-while-revalidate-with-an-empty-cache/home/scene/layers/constants';

type Props = { place: (typeof PLACES)[number]; time: number };

/** In seconds: when each move starts in a round, and how long it takes. */
const LEAVE = { from: 1.4, takes: 0.9 };
const SETTLE = { from: 2.1, takes: 0.7 };
const LAND = { from: 3, takes: 1.2 };

/** How long the new layer takes to reach its full size, in seconds. */
const GROWS = 0.5;

/** How far the old layer slides away, and how high above its place the new one starts. */
const AWAY = 1.8;
const ABOVE = 0.95;

const { lerp, smootherstep } = THREE.MathUtils;

const during = ({ from, takes }: typeof LEAVE, time: number) => {
  return smootherstep(time, from, from + takes);
};

const toHeight = (place: number) => {
  return (place - 1) * STEP;
};

/**
 * The bottom layer leaves, then comes back as the new one on top, and the others move down a place.
 * The stack ends a round as it began, so the next one starts without a jump.
 */
const toPose = ({ place, time }: Props) => {
  if (place > 0) {
    const y = lerp(toHeight(place), toHeight(place - 1), during(SETTLE, time));

    return { scale: 1, x: 0, y };
  }

  if (time < LAND.from) {
    const gone = during(LEAVE, time);

    return { scale: 1 - gone ** 3, x: AWAY * gone, y: toHeight(place) };
  }

  const landed = during(LAND, time);
  const top = toHeight(PLACES.length - 1);

  return {
    scale: smootherstep(time, LAND.from, LAND.from + GROWS),
    x: 0,
    y: lerp(top + ABOVE, top, landed),
  };
};

export { toPose };
