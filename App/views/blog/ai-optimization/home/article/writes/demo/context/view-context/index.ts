import { useState } from 'react';

// Constants
import type { VIEWS } from '@/views/blog/ai-optimization/home/article/writes/demo/constants';

type View = (typeof VIEWS)[number];

const useViewContext = () => {
  const [view, setView] = useState<View>('html');

  return { setView, view };
};

export { useViewContext, type View };
