// Three
import { THREE } from '@/three';

// Constants
import { SCAN } from './constants';

const LENGTH = 6.4;

const HELD = 4.5;

const ease = (time: number, from: number, to: number) => {
  return THREE.MathUtils.smootherstep(time, from, to);
};

const at = ({ still, time }: { still: boolean; time: number }) => {
  const now = still ? HELD : time % LENGTH;

  return {
    kept: 1 - ease(now, 5.4, 6),
    scan: THREE.MathUtils.lerp(SCAN.from, SCAN.to, ease(now, 0.6, 3.6)),
    shown: ease(now, 0.4, 0.7) - ease(now, 3.5, 3.8),
  };
};

export { at };
