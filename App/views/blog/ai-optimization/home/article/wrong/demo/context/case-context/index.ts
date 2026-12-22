import { useState } from 'react';

// Constants
import type { CASES } from '@/views/blog/ai-optimization/home/article/wrong/demo/constants';

type Case = (typeof CASES)[number];

const useCaseContext = () => {
  const [choice, setChoice] = useState<Case>('passes');

  return { choice, setChoice };
};

export { useCaseContext, type Case };
