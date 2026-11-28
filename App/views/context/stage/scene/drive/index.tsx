import React, { PropsWithChildren, useEffect, useRef } from 'react';

import { useResponsive } from 'design/hooks';

import { Fiber } from '@/three';

import { MarkProvider, type Glyph } from '@/views/context';

import { useStageContext } from '@/views/context/stage/context';
import { scroll } from '@/views/context/stage/scroll';

import { GLYPHS, OPENING } from '@/views/constants';

const HOLD = 300;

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
  const { read } = useStageContext();
  const scrolled = useRef(-HOLD);
  const shown = useRef<Glyph>(GLYPHS[OPENING]);

  const pick = () => {
    if (still || performance.now() - scrolled.current >= HOLD) {
      shown.current = GLYPHS[read()];
    }

    return shown.current;
  };

  useEffect(() => {
    const mark = () => {
      scrolled.current = performance.now();
      invalidate();
    };

    window.addEventListener('scroll', mark, { passive: true });

    return () => {
      window.removeEventListener('scroll', mark);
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
