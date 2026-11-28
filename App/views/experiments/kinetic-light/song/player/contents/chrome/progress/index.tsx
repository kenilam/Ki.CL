import React from 'react';

// Components
import { SeekInput } from 'design/components';

// Hooks
import { useProgress } from './use-progress';

const Progress: React.FunctionComponent = () => {
  const { elapsed, length, move, playbackState } = useProgress();

  return (
    <SeekInput
      disabled={
        playbackState === 'idle' ||
        playbackState === 'loading' ||
        playbackState === 'failed'
      }
      duration={length}
      elapsed={elapsed}
      onSeek={move}
    />
  );
};

export { Progress };
