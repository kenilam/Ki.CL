import { useState } from 'react';

// Constants
import type { ANIMALS } from '@/views/blog/css-anchor-positioning/home/article/context/demo/constants';

type Choice = (typeof ANIMALS)[number];

const useChoiceContext = () => {
  const [choice, setChoice] = useState<Choice | null>(null);

  return { choice, setChoice };
};

export { useChoiceContext, type Choice };
