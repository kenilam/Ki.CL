import { useState } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

const usePlayContext = () => {
  const { prefersReducedMotion } = useResponsive();
  const [paused, setPaused] = useState(prefersReducedMotion);

  return { paused, setPaused };
};

export { usePlayContext };
