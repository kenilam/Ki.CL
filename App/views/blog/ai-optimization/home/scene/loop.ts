// Three
import { THREE } from '@/three';

const LENGTH = 6.4;

const HELD = 4.5;

const ease = (time: number, from: number, to: number) => {
  return THREE.MathUtils.smootherstep(time, from, to);
};

const at = ({ still, time }: { still: boolean; time: number }) => {
  const now = still ? HELD : time % LENGTH;

  return {
    fill: ease(now, 2.3, 3.7) - ease(now, 5.5, 5.9),
    wait: 1 - ease(now, 2, 2.4) + ease(now, 5.9, 6.3),
  };
};

export { at };
