import React from 'react';

// Components
import { Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useWhyContext } from '@/views/blog/ai-optimization/home/article/why/demo/context';

const Ends: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');
  const { reader } = useWhyContext();

  return (
    <output>
      <Text is='strong'>{t(`article.why.demo.ends.${reader}`)}</Text>
    </output>
  );
};

export { Ends };
