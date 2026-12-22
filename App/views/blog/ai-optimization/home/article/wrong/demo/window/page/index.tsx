import React from 'react';

// Components
import { Layout, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Constants
import { CLASS_NAME } from '@/views/blog/ai-optimization/home/article/wrong/demo/constants';

const Page: React.FunctionComponent = () => {
  const { t } = useTranslation('blog');

  return (
    <Layout autoFlow='row' gap='narrow'>
      <div className={`${CLASS_NAME}__page`}>
        <Text is='strong' lookLike='h2'>
          {t('title', { context: 'ai_optimization' })}
        </Text>
        <Text is='span' variant='secondary'>
          {t('description', { context: 'ai_optimization' })}
        </Text>
      </div>
    </Layout>
  );
};

export { Page };
