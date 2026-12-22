import { useState } from 'react';

// Constants
import { NOWHERE } from '@/views/blog/ai-optimization/home/article/got/demo/constants';

const useAddressContext = () => {
  const [address, setAddress] = useState(NOWHERE);

  return { address, setAddress };
};

export { useAddressContext };
