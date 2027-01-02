import React, { useState } from 'react';

// Components
import { Animation } from 'design/components';

// Hooks
import { useFlow, type Options } from './use-flow';

type Props = Options & { className: string };

/** The canvas the rods are drawn on, which fades in with them. Without WebGPU it stays empty. */
const Canvas: React.FunctionComponent<Props> = ({
  className,
  onDrawn,
  ...rest
}) => {
  const [isDrawn, setDrawn] = useState(false);

  const canvas = useFlow({
    ...rest,
    onDrawn: () => {
      setDrawn(true);
      onDrawn?.();
    },
  });

  return (
    <Animation duration='slowest' easing='ease-sine-out' hold in={isDrawn}>
      <canvas aria-hidden className={className} ref={canvas} />
    </Animation>
  );
};

export { Canvas };
