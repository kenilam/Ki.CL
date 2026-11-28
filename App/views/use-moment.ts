import { useEffect } from 'react';

import { useInView } from 'design/hooks';

import { useStageContext } from '@/views/context';

import type { Moment } from './constants';

const useMoment = <Element extends HTMLElement>(moment: Moment) => {
  const { mark } = useStageContext();
  const { inView, ref } = useInView<Element>({
    rootMargin: '-50% 0px -50% 0px',
  });

  useEffect(() => {
    if (!inView) {
      return;
    }

    mark(moment);
  }, [inView, mark, moment]);

  return ref;
};

export { useMoment };
