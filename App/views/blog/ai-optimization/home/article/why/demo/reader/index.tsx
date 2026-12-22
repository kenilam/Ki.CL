import React from 'react';

// Components
import { Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';
import { useCycle } from '@/views/blog/ai-optimization/home/article/context';

// Context
import { useWhyContext } from '@/views/blog/ai-optimization/home/article/why/demo/context';

// Constants
import { READERS } from '@/views/blog/ai-optimization/home/article/why/demo/constants';

const Reader: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');
  const { paused, reader, setReader } = useWhyContext();
  const { ref } = useCycle<typeof reader, HTMLElement>({
    paused,
    set: setReader,
    value: reader,
    values: READERS,
  });

  return (
    <Text is='p' ref={ref} role='status'>
      {t(`article.why.demo.story.${reader}`)}
    </Text>
  );
};

export { Reader };
