import { useInView, useResponsive } from 'design/hooks';

import { useStageContext } from '@/views/context';

const WHOLE = 0.99;

const useWithin = <Element extends HTMLElement>() => {
  const { prefersReducedMotion } = useResponsive();
  const { ready } = useStageContext();
  const { inView, ref } = useInView<Element>({ once: true, threshold: WHOLE });

  return { ref, within: (inView && ready) || prefersReducedMotion };
};

export { useWithin };
