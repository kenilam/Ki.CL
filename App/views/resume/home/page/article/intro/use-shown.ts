import { useResponsive } from 'design/hooks';

import { useStageContext } from '@/views/context';

const useShown = () => {
  const { prefersReducedMotion } = useResponsive();
  const { ready } = useStageContext();

  return ready || prefersReducedMotion;
};

export { useShown };
