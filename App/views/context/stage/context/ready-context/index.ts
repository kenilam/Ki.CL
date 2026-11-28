import { useEffect, useState } from 'react';

const WAIT = 4000;

const useReadyContext = () => {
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

export { useReadyContext };
