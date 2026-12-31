import React from 'react';

// Hooks
import { usePlace } from './use-place';
import { useTurn } from './use-turn';

type Props = React.PropsWithChildren<
  Parameters<typeof usePlace>[0] & Partial<Parameters<typeof useTurn>[0]>
>;

/** Puts a scene over its slot on the page and turns it towards the pointer. */
const Place: React.FunctionComponent<Props> = ({
  children,
  look,
  reach = 1,
  size,
}) => {
  const place = usePlace({ look, size });
  const turn = useTurn({ reach });

  return (
    <group ref={place}>
      <group ref={turn}>{children}</group>
    </group>
  );
};

export { Place };
