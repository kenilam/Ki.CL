// Context
import { useEngineContext } from '@/views/experiments/factory-arm/home/workspace/stage/scene/engine/context';

// Arm geometry
import { collides } from '@/views/experiments/factory-arm/home/workspace/context';

/** How close the arm comes to an obstacle it doesn't know of before it feels it, in metres. */
const FEEL = 0.01;

/**
 * An obstacle neither the overhead camera nor the sensors saw, the arm feels
 * as it touches it, as a torque sensor would, and knows from then on. Returns
 * what it felt this frame.
 */
const useFeel = () => {
  const { conductor, joints, known, learn, note, obstacles } =
    useEngineContext();

  return () => {
    const held = conductor.state.holding?.own;
    const felt = obstacles.current.filter((solid) => {
      return (
        !known.current.has(solid.id) &&
        collides(
          joints.current,
          held && {
            size: held.size,
            yaw: 0,
            offset: { x: 0, y: -held.size[1] / 2, z: 0 },
          },
          [solid],
          FEEL
        )
      );
    });

    if (felt.length) {
      learn(
        felt.map(({ id }) => {
          return id;
        })
      );
      note(
        {
          context: 'felt',
          values: {
            ids: felt
              .map(({ id }) => {
                return id;
              })
              .join(', '),
          },
        },
        'warning'
      );
    }

    return felt;
  };
};

export { useFeel };
