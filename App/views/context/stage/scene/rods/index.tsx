import React from 'react';

// Flow
import { Around } from '@/flow';

// Context
import { useStageContext } from '@/views/context/stage/context';

type Props = { onMissing: () => void };

/** The text keeps to the start of the page, which leaves the end to the rods. The opening has words in its lower corner too. */
const gather = () => {
  const isOpening = window.scrollY < window.innerHeight / 2;

  return {
    isOpening,
    isRaised: isOpening,
    name: 'page',
    side: 'end',
  } as const;
};

/** The same rods as on the experiments page. */
const Rods: React.FunctionComponent<Props> = ({ onMissing }) => {
  const { settle } = useStageContext();

  return <Around gather={gather} onDrawn={settle} onMissing={onMissing} />;
};

export { Rods };
