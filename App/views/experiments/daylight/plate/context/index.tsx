import React, { PropsWithChildren, useState } from 'react';

// Partials
import { OrbProvider } from '@/views/experiments/daylight/context';

// Utilities
import { toNearestHere } from '@/views/experiments/daylight/nearest';

/** On a tall panel the words are at the foot, so the drawing sits above the middle. */
const DROP = -0.125;

const NO_PLACES = [] as const;

const PlateProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const [date] = useState(() => {
    return new Date();
  });
  const [centre] = useState(() => {
    return toNearestHere(date);
  });

  return (
    <OrbProvider
      active={-1}
      centre={centre}
      date={date}
      drop={DROP}
      places={NO_PLACES}
    >
      {children}
    </OrbProvider>
  );
};

export { PlateProvider };
