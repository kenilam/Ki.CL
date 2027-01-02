import React, { useEffect, useRef } from 'react';

import { useResponsive } from 'design/hooks';

import { Fiber } from '@/three';

const SETTLED = 1.8;

type Props = { onDrawn: () => void };

const Settle: React.FunctionComponent<Props> = ({ onDrawn }) => {
  const { prefersReducedMotion: still } = useResponsive();
  const told = useRef(false);

  useEffect(() => {
    if (!still) {
      return;
    }

    onDrawn();
  }, [onDrawn, still]);

  Fiber.useFrame(({ clock }) => {
    if (told.current || clock.elapsedTime < SETTLED) {
      return;
    }

    told.current = true;
    onDrawn();
  });

  return null;
};

export { Settle };
