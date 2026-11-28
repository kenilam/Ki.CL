import { useEffect, useRef } from 'react';

// Context
import { usePlayerContext } from '@/views/experiments/kinetic-light/song/player/context';

const usePlay = () => {
  const { arranging, play, playbackState } = usePlayerContext();
  const button = useRef<HTMLButtonElement>(null);
  const busy = playbackState === 'loading' || arranging;

  useEffect(() => {
    if (busy) {
      return;
    }

    button.current?.focus({ focusVisible: true, preventScroll: true });
  }, [busy]);

  return { busy, button, play, playbackState };
};

export { usePlay };
