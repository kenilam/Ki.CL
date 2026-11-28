// Three
import { Fiber } from '@/three';

// Context
import { useEngineContext } from '@/views/experiments/factory-arm/home/workspace/stage/scene/engine/context';

// Kinematics
import {
  bearing,
  forward,
} from '@/views/experiments/factory-arm/home/workspace/context';

// Partials
import { useFeel } from './use-feel';
import { useFlush } from './use-flush';
import { useSense } from './use-sense';

/** Each frame: what the arm felt and sensed goes to the conductor, its command to the arm, its events to the cell. */
const useDrive = () => {
  const { conductor, joints, moving, setCommand } = useEngineContext();
  const feel = useFeel();
  const flush = useFlush();
  const sense = useSense();

  Fiber.useFrame((_, delta) => {
    sense(feel());

    setCommand(
      conductor.frame({
        pad: forward(joints.current),
        facing: bearing(joints.current),
        delta,
        now: performance.now(),
        moved: moving.current?.at ?? -Infinity,
      })
    );

    flush();
  });
};

export { useDrive };
