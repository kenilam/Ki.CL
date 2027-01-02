import React from 'react';

// Libraries
import classNames from 'classnames';

// Context
import { Cubes as Origin } from '@/views/context';
import { useHomeContext } from '@/views/experiments/home/context';

// Hooks
import { usePose } from './use-pose';

/** The mark from the about page, for a browser or a graphics card that can't draw the rods. */
const Cubes: React.FunctionComponent = () => {
  const { settle } = useHomeContext();
  const toPose = usePose();

  return (
    <div
      aria-hidden
      className={classNames(
        'kicl-background-color-body',
        'kicl-inset-0',
        'kicl-pointer-events-none',
        'kicl-position-fixed',
        'kicl-print-hidden',
        'kicl-z-index-behind'
      )}
    >
      <Origin onDrawn={settle} toPose={toPose} />
    </div>
  );
};

export { Cubes };
