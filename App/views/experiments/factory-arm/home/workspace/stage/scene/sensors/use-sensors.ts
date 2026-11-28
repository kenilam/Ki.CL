// Three
import { Fiber } from '@/three';

// Context
import { useStageContext } from '@/views/experiments/factory-arm/home/workspace/stage/context';

// Sense
import { sense } from './sense';

const useSensors = () => {
  const { joints, learn, obstacles, setSeeing } = useStageContext();

  Fiber.useFrame(() => {
    const seen = sense(joints.current, obstacles.current);

    setSeeing(new Set(seen.keys()));
    learn([...seen.values()].flat());
  });
};

export { useSensors };
