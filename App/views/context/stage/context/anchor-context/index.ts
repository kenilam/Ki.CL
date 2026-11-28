import { useRef } from 'react';

const useAnchorContext = () => {
  const anchor = useRef<HTMLHeadingElement>(null);

  return { anchor };
};

export { useAnchorContext };
