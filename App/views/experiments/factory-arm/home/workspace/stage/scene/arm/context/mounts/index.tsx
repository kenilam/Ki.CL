import React from 'react';

// Partials
import { Mount } from './mount';

// Constants
import { SENSORS } from '@/views/experiments/factory-arm/home/workspace/context';
import type { Sensor } from '@/views/experiments/factory-arm/home/workspace/context';

type Props = Pick<Sensor, 'link'>;

/** The sensors on one link, placed in that link's frame. */
const Mounts: React.FunctionComponent<Props> = ({ link }) => {
  return (
    <>
      {SENSORS.filter((sensor) => {
        return sensor.link === link;
      }).map(({ id }) => {
        return <Mount id={id} key={id} />;
      })}
    </>
  );
};

export { Mounts };
