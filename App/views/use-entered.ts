import { useInView, useResponsive } from 'design/hooks';

const useEntered = <Element extends HTMLElement = HTMLHeadingElement>() => {
  const { prefersReducedMotion } = useResponsive();
  const { inView, ref } = useInView<Element>({
    once: true,
    rootMargin: '0px 0px -35% 0px',
  });

  return { entered: inView || prefersReducedMotion, ref };
};

export { useEntered };
