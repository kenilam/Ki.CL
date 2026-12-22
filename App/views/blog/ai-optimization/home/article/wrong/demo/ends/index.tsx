import React from 'react';

// Components
import { Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useWrongContext } from '@/views/blog/ai-optimization/home/article/wrong/demo/context';

const Ends: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');
  const { choice } = useWrongContext();

  return (
    <output>
      <Text is='strong'>{t(`article.wrong.demo.ends.${choice}`)}</Text>
    </output>
  );
};

export { Ends };
