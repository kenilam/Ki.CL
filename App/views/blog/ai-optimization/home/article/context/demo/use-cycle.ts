import { useEffect, useState } from 'react';

// Hooks
import { useInView, useResponsive } from 'design/hooks';

type Props<Value> = {
  /** Given by a demo with a pause button, which then decides alone whether it plays. */
  paused?: boolean;
  period?: number;
  set: (value: Value) => void;
  value: Value;
  values: readonly Value[];
};

const PERIOD = 4000;

/** Steps through a demo's states while it is on screen, until the reader picks one where the demo has a control. */
const useCycle = <Value, Element extends HTMLElement = HTMLFieldSetElement>({
  paused,
  period = PERIOD,
  set,
  value,
  values,
}: Props<Value>) => {
  const { prefersReducedMotion: still } = useResponsive();
  const { inView, ref } = useInView<Element>();
  const [held, setHeld] = useState(false);
  const stopped = paused ?? (held || still);

  useEffect(() => {
    if (stopped || !inView) {
      return;
    }

    const timer = window.setTimeout(() => {
      set(values[(values.indexOf(value) + 1) % values.length]);
    }, period);

    return () => {
      window.clearTimeout(timer);
    };
  }, [inView, period, set, stopped, value, values]);

  const hold = () => {
    setHeld(true);
  };

  return { hold, ref };
};

export { useCycle };
