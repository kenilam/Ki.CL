// Three
import { THREE } from '@/three';

const LENGTH = 6.4;

const HELD = 3;

const ease = (time: number, from: number, to: number) => {
  return THREE.MathUtils.smootherstep(time, from, to);
};

const at = ({ still, time }: { still: boolean; time: number }) => {
  const now = still ? HELD : time % LENGTH;

  return {
    glide: ease(now, 0.3, 1.5),
    leave: ease(now, 3.8, 4.8),
    open: ease(now, 1.75, 2.35) - ease(now, 4.2, 4.7),
    press: ease(now, 1.5, 1.75) - ease(now, 4.2, 4.5),
    shown: ease(now, 0.3, 0.6) - ease(now, 4.4, 4.8),
  };
};

export { at };
