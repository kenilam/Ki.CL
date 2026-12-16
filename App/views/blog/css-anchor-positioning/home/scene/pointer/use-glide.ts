import { useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Three
import { Fiber, THREE } from '@/three';

// Constants
import * as loop from '@/views/blog/css-anchor-positioning/home/scene/loop';
import { TRIGGER } from '@/views/blog/css-anchor-positioning/home/scene/constants';

const START = new THREE.Vector3(2.6, -2.4, 0.5);
const REST = new THREE.Vector3(
  0.45,
  TRIGGER.y - 0.05,
  TRIGGER.depth / 2 + 0.12
);
const END = new THREE.Vector3(2.8, 2.4, 0.5);
const HIDDEN = 0.001;

const useGlide = () => {
  const node = useRef<THREE.Group>(null);
  const { prefersReducedMotion: still } = useResponsive();

  Fiber.useFrame(({ clock }) => {
    if (!node.current) {
      return;
    }

    const { glide, leave, shown } = loop.at({ still, time: clock.elapsedTime });

    node.current.position.lerpVectors(START, REST, glide).lerp(END, leave);
    node.current.scale.setScalar(Math.max(HIDDEN, shown));
    node.current.visible = shown > HIDDEN;
  });

  return node;
};

export { useGlide };
