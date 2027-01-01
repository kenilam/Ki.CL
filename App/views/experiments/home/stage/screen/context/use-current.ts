import { useEffect, useState } from 'react';

/**
 * Whether the panel at `index` shows: from when the page is a screen away to when the next panel has covered it. The
 * panels are stacked in the sticky stage, so none ever leaves the window for an observer to see.
 */
const useCurrent = (index: number) => {
  const [current, setCurrent] = useState(false);

  useEffect(() => {
    const read = () => {
      setCurrent(Math.abs(window.scrollY / window.innerHeight - index) < 1);
    };

    read();
    window.addEventListener('scroll', read, { passive: true });
    window.addEventListener('resize', read);

    return () => {
      window.removeEventListener('scroll', read);
      window.removeEventListener('resize', read);
    };
  }, [index]);

  return current;
};

export { useCurrent };
