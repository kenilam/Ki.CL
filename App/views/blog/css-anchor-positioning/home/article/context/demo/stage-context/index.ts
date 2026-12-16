import { useId, useRef } from 'react';

const useStageContext = () => {
  const hint = useId();
  const stage = useRef<HTMLDivElement>(null);

  return { hint, stage };
};

export { useStageContext };
