import { useState } from 'react';

// Context
import { useStageContext } from '@/views/experiments/factory-arm/home/workspace/stage/context';

/** An obstacle's size. It never changes; only where it stands does. */
const useSize = (id: string) => {
  const { obstacles } = useStageContext();

  const [size] = useState(() => {
    const { min, max } = obstacles.current.find((solid) => {
      return solid.id === id;
    })!;

    return [max.x - min.x, max.y - min.y, max.z - min.z] as [
      number,
      number,
      number,
    ];
  });

  return size;
};

export { useSize };
