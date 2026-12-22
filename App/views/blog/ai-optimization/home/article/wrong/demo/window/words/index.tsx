import React from 'react';

// Components
import { Layout, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Constants
import { CLASS_NAME } from '@/views/blog/ai-optimization/home/article/wrong/demo/constants';

const Words: React.FunctionComponent = () => {
  const translations = {
    aiOptimization: useTranslation('ai-optimization'),
    blog: useTranslation('blog'),
  };

  return (
    <Layout autoFlow='row' gap='narrow'>
      <div className={`${CLASS_NAME}__words`}>
        <Text is='p' unstyled>
          {translations.blog.t('description', { context: 'ai_optimization' })}
        </Text>
        <Text is='p' unstyled>
          {translations.aiOptimization.t('article.readers.only')}
        </Text>
      </div>
    </Layout>
  );
};

export { Words };
