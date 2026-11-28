import { useMemo } from 'react';

// Context
import { useSceneContext } from '@/views/experiments/kinetic-light/context/stage-context/scene/context';

// Stage
import { SCALE } from '@/views/experiments/kinetic-light/context/stage-context/playhead';

const BARS_PER_SHOT = 8;

const useFraming = () => {
  const { sections, sheet } = useSceneContext();
  const staves = useMemo(() => {
    const top = Math.min(
      ...sheet.staves.map(({ top }) => {
        return top;
      })
    );
    const bottom = Math.max(
      ...sheet.staves.map(({ bottom }) => {
        return bottom;
      })
    );

    return {
      center: ((top + bottom) / 2) * SCALE,
      depth: (bottom - top) * SCALE,
    };
  }, [sheet]);
  const cuts = useMemo(() => {
    const firsts = sections.length
      ? sections
      : sheet.bars
          .map((_, index) => {
            return index + 1;
          })
          .filter((bar) => {
            return (bar - 1) % BARS_PER_SHOT === 0;
          });

    return firsts
      .map((bar) => {
        return sheet.bars[bar - 1]?.time;
      })
      .filter((time) => {
        return time !== undefined;
      })
      .sort((a, b) => {
        return a - b;
      });
  }, [sections, sheet]);

  return { cuts, staves };
};

export { useFraming };
