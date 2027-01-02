import React, { PropsWithChildren, useEffect } from 'react';

import { useResponsive } from 'design/hooks';

import { Fiber } from '@/three';

import { MarkProvider } from '@/views/context';

import { scroll } from '@/views/context/scroll';

const GLYPH = [
  '#..#..#',
  '.#.#.#.',
  '..###..',
  '#######',
  '..###..',
  '.#.#.#.',
  '#..#..#',
] as const;

const pick = () => {
  return GLYPH;
};

const LIGHT = { ambient: 1, environment: 0.35, key: 1 };

const OCCLUSION = { halfRes: true, quality: 'medium', samples: 4 } as const;

const sway = () => {
  return Math.sin(scroll().past * 1.3) * 0.5;
};

const rest = () => {
  return 0;
};

const Drive: React.FunctionComponent<PropsWithChildren> = ({ children }) => {
  const { prefersReducedMotion: still } = useResponsive();
  const invalidate = Fiber.useThree(({ invalidate }) => {
    return invalidate;
  });

  useEffect(() => {
    const mark = () => {
      invalidate();
    };

    // The part of the page in the middle is known a moment after the scroll.
    window.addEventListener('scroll', mark, { passive: true });
    window.addEventListener('scrollend', mark);

    return () => {
      window.removeEventListener('scroll', mark);
      window.removeEventListener('scrollend', mark);
    };
  }, [invalidate]);

  return (
    <MarkProvider
      ink='backgroundColor'
      light={LIGHT}
      occlusion={OCCLUSION}
      pick={pick}
      sway={still ? rest : sway}
    >
      {children}
    </MarkProvider>
  );
};

export { Drive };
