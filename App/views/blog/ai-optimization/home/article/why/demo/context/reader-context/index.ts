import { useState } from 'react';

// Constants
import type { READERS } from '@/views/blog/ai-optimization/home/article/why/demo/constants';

type Reader = keyof typeof READERS;

const useReaderContext = () => {
  const [reader, setReader] = useState<Reader>('plain');

  return { reader, setReader };
};

export { useReaderContext, type Reader };
