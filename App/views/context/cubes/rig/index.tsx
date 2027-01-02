import React, { PropsWithChildren, useRef } from 'react';

import { useResponsive } from 'design/hooks';

import { Fiber, type THREE } from '@/three';

import { GRID } from '@/views/context/cubes/constants';

type Size = { height: number; width: number };

type Props = PropsWithChildren<{
  /** Where the mark goes and how wide it is, asked once a frame. */
  toPose: (
    viewport: Size,
    screen: Size
  ) => { size: number; x: number; y: number };
}>;

const Rig: React.FunctionComponent<Props> = ({ children, toPose }) => {
  const { prefersReducedMotion: still } = useResponsive();
  const group = useRef<THREE.Group>(null);
  const settled = useRef(false);

  Fiber.useFrame(({ size, viewport }, delta) => {
    if (!group.current) {
      return;
    }

    const pose = toPose(viewport, size);
    const amount = still || !settled.current ? 1 : 1 - Math.exp(-delta * 3);
    const { position, scale } = group.current;

    settled.current = true;
    position.x += (pose.x - position.x) * amount;
    position.y += (pose.y - position.y) * amount;
    scale.setScalar(scale.x + (pose.size / GRID - scale.x) * amount);
  });

  return <group ref={group}>{children}</group>;
};

export { Rig };
