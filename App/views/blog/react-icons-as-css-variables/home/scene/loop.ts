// Three
import { THREE } from '@/three';

const LENGTH = 6.4;

const HELD = 3;

const AWAY = 1.7;

const at = ({ still, time }: { still: boolean; time: number }) => {
  const now = still ? HELD : time % LENGTH;
  const behind =
    THREE.MathUtils.smootherstep(now, 0.6, 2) -
    THREE.MathUtils.smootherstep(now, 4.6, 6);

  return AWAY * (1 - behind);
};

export { at };
