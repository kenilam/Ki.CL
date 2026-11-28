// Context
import { useEngineContext } from '@/views/experiments/factory-arm/home/workspace/stage/scene/engine/context';

const useFlush = () => {
  const { alarm, calm, conductor, note, obstruct, park, skip, unpark } =
    useEngineContext();

  return () => {
    conductor.flush().forEach((event) => {
      if (event.type === 'note') {
        note(event.note, event.level);

        return;
      }

      if (event.type === 'refuse') {
        // It waits red, with what's in its way lit, till the cell changes.
        park(event.target, event.across);
        obstruct(event.across);
        skip(event.target);

        return;
      }

      if (event.type === 'unpark') {
        unpark(event.target);

        return;
      }

      if (event.type === 'alarm') {
        alarm();

        return;
      }

      calm();
    });
  };
};

export { useFlush };
