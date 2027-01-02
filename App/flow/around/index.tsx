import React from 'react';

// Libraries
import classNames from 'classnames';

// Partials
import { Canvas } from '@/flow/canvas';

// Hooks
import { useAir, type Options } from './use-air';
import { useBody } from './use-body';

type Props = Options & {
  onDrawn?: () => void;
  onMissing?: () => void;
};

/** A body of stone and glass rods that flows like water, on the side a page leaves empty. Without WebGPU the canvas stays empty. */
const Around: React.FunctionComponent<Props> = ({
  gather,
  onDrawn,
  onMissing,
}) => {
  const body = useBody();
  const read = useAir({ gather });

  return (
    <Canvas
      body={body}
      canTravel
      className={classNames(
        'kicl-block-size-full',
        'kicl-inline-size-full',
        'kicl-inset-0',
        'kicl-pointer-events-none',
        'kicl-position-fixed',
        'kicl-print-hidden',
        'kicl-z-index-behind'
      )}
      onDrawn={onDrawn}
      onMissing={onMissing}
      read={read}
    />
  );
};

export { Around };
