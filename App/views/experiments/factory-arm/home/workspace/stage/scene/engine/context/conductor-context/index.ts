import { useEffect, useState } from 'react';

// Context
import type { useStageContext } from '@/views/experiments/factory-arm/home/workspace/stage/context';

// Engine
import {
  conduct,
  later,
  world,
} from '@/views/experiments/factory-arm/home/workspace/context';

/**
 * The conductor for one run, which keeps the cell as it plans with it and
 * the job the arm works through. Its plans are made in two workers, off the
 * page's thread: one for the plans the arm waits on, one for trying refused
 * cases again, so a slow refusal holds up neither the frames nor the arm.
 */
const useConductorContext = ({
  boxes,
  busy,
  known,
  obstacles,
}: Pick<
  ReturnType<typeof useStageContext>,
  'boxes' | 'busy' | 'known' | 'obstacles'
>) => {
  const [planners] = useState(() => {
    return { arm: later(), background: later() };
  });
  const [conductor] = useState(() => {
    return conduct({
      // It knows the obstacles the overhead camera sees; the sensors find the rest.
      world: world(
        boxes,
        obstacles.current.filter(({ id }) => {
          return known.current.has(id);
        })
      ),
      planners,
      // Turned a quarter as it rests when its width lies along z, as it's drawn.
      resting: (own) => {
        const made = boxes.find(({ id }) => {
          return id === own.id;
        });

        return made && Math.abs(own.size[0] - made.size[0]) > 1e-6
          ? Math.PI / 2
          : 0;
      },
    });
  });

  useEffect(() => {
    return () => {
      planners.arm.stop();
      planners.background.stop();
    };
  }, [planners]);

  // The panel asks before starting over while the arm works.
  useEffect(() => {
    busy(conductor.busy);

    return () => {
      return busy(null);
    };
  }, [busy, conductor]);

  return { conductor };
};

export { useConductorContext };
