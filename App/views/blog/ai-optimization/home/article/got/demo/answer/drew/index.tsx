import React from 'react';

// Components
import { Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useGotContext } from '@/views/blog/ai-optimization/home/article/got/demo/context';

// Constants
import { POSTS } from '@/views/routes';

const Drew: React.FunctionComponent = () => {
  const translations = {
    aiOptimization: useTranslation('ai-optimization'),
    blog: useTranslation('blog'),
  };
  const { address } = useGotContext();
  const post = POSTS.find(({ to }) => {
    return to === address;
  });

  return (
    <>
      <Text is='span' lookLike='small' variant='secondary'>
        {translations.aiOptimization.t('article.got.demo.drew')}
      </Text>
      {post ? (
        <>
          <Text is='strong' lookLike='h3'>
            {translations.blog.t('title', { context: post.context })}
          </Text>
          <Text is='span'>
            {translations.blog.t('description', { context: post.context })}
          </Text>
        </>
      ) : (
        <Text is='span'>
          {translations.aiOptimization.t('article.got.demo.nowhere')}
        </Text>
      )}
    </>
  );
};

export { Drew };
