import React, { PropsWithChildren, useState } from 'react';

import { OrbProvider } from '@/views/experiments/daylight/context';
import { toNearestHere } from '@/views/experiments/daylight/nearest';

import { useTurn } from './use-turn';

const NO_PLACES = [] as const;

const PreviewProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const [date] = useState(() => {
    return new Date();
  });
  const [here] = useState(() => {
    return toNearestHere(date);
  });
  const centre = useTurn(here);

  return (
    <OrbProvider
      active={-1}
      centre={centre}
      date={date}
      drop={0}
      places={NO_PLACES}
    >
      {children}
    </OrbProvider>
  );
};

export { PreviewProvider };
