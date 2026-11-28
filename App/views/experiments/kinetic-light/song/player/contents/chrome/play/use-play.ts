import { useEffect, useRef } from 'react';

// Context
import { usePlayerContext } from '@/views/experiments/kinetic-light/song/player/context';

const usePlay = () => {
  const { arranging, pause, play, playbackState } = usePlayerContext();
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (playbackState !== 'playing' && playbackState !== 'paused') {
      return;
    }

    button.current?.focus({ focusVisible: true, preventScroll: true });
  }, [playbackState]);

  return { arranging, button, pause, play, playbackState };
};

export { usePlay };
