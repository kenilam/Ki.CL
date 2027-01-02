import type React from 'react';

// Hooks
import { useResponsive, useTranslation } from 'design/hooks';

// Context
import type { Cubes } from '@/views/context';
import { useHomeContext } from '@/views/experiments/home/context';

type Pose = React.ComponentProps<typeof Cubes>['toPose'];

/** Of the window's width, from its middle. */
const ACROSS = {
  true: { list: 0.36, opening: 0.36 },
  false: { list: 0.38, opening: 0.24 },
} as const;

/** The mark keeps to the side the experiment in view leaves empty, as the rods do. */
const usePose = (): Pose => {
  const { isNarrow } = useResponsive();
  const { i18n } = useTranslation();
  const { read } = useHomeContext();

  return ({ height, width }) => {
    const current = read();
    const end = i18n.dir() === 'rtl' ? -1 : 1;
    const side = current?.isOdd ? -end : end;
    const across = ACROSS[String(isNarrow) as `${boolean}`];

    return {
      size: Math.min(height, width) * 0.5,
      x: side * width * (current ? across.list : across.opening),
      y: 0,
    };
  };
};

export { usePose };
