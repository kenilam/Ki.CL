import { useEffect, useState } from 'react';

/** Longer than this and the page comes in without its graphic. */
const WAIT = 4000;

/** Whether the page's graphic is drawn, which the rest of the page waits for. */
const useReady = () => {
  const [ready, setReady] = useState(false);

  const settle = () => {
    setReady(true);
  };

  useEffect(() => {
    const timer = window.setTimeout(settle, WAIT);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  return { ready, settle };
};

export { useReady };
