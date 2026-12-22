import { useState } from 'react';

// Constants
import type { READERS } from '@/views/blog/ai-optimization/home/article/why/demo/constants';

type Reader = (typeof READERS)[number];

const useReaderContext = () => {
  const [reader, setReader] = useState<Reader>('person');

  return { reader, setReader };
};

export { useReaderContext, type Reader };
