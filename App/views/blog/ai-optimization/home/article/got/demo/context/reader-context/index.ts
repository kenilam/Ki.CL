import { useState } from 'react';

// Constants
import type { READERS } from '@/views/blog/ai-optimization/home/article/got/demo/constants';

type Reader = (typeof READERS)[number];

const useReaderContext = () => {
  const [reader, setReader] = useState<Reader>('program');

  return { reader, setReader };
};

export { useReaderContext, type Reader };
