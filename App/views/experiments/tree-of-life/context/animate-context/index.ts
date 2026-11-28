import { useMemo, useState } from 'react';

const useAnimateContext = () => {
  /*
   * On by default. Growth leaving the focused taxon and travelling outward is
   * the thing this view is about, and it was turned off back when the control
   * did nothing visible - the tree arrived on its own schedule whatever the
   * setting said. Now that it plays out a level at a time, arriving to it is
   * the point rather than something to wait through, and the control is there
   * to land the tree at once when that is what you want.
   */
  const [animate, setAnimate] = useState(true);

  return useMemo(() => {
    return { animate, setAnimate };
  }, [animate]);
};

export { useAnimateContext };
