import { useRef, useState } from 'react';

// Physics
import type { RapierRigidBody } from '@react-three/rapier';

// Three
import { Fiber } from '@/three';

// Context
import { useStageContext } from '@/views/experiments/factory-arm/home/workspace/stage/context';

// Spec
import type { Solid } from '@/views/experiments/factory-arm/home/workspace/context';

const centre = ({ min, max }: Solid) => {
  return {
    x: (min.x + max.x) / 2,
    y: (min.y + max.y) / 2,
    z: (min.z + max.z) / 2,
  };
};

const useFollow = (id: string) => {
  const { obstacles } = useStageContext();
  const body = useRef<RapierRigidBody>(null);
  const [{ x, y, z }] = useState(() => {
    return centre(
      obstacles.current.find((solid) => {
        return solid.id === id;
      })!
    );
  });

  Fiber.useFrame(() => {
    const solid = obstacles.current.find((each) => {
      return each.id === id;
    });

    if (solid) {
      body.current?.setNextKinematicTranslation(centre(solid));
    }
  });

  return { body, position: [x, y, z] as [number, number, number] };
};

export { useFollow };
