import { useState } from 'react';

// Constants
import type { Tag } from '@/views/blog/ai-translation/home/article/changed/changes/constants';

const useTagContext = () => {
  const [tag, setTag] = useState<Tag>('zh-Hant');

  return { setTag, tag };
};

export { useTagContext };
