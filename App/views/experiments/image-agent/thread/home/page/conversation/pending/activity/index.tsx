import React from 'react';

// Components
import { Animated, BubbleContent, Layout } from 'design/components';

// Partials
import { Working } from '@/views/experiments/image-agent/thread/home/page/conversation/context';

// Context
import { useThreadHomeContext } from '@/views/experiments/image-agent/thread/home/context';

// Hooks
import { useTranslation } from 'design/hooks';

/** The step the agent is on. Until it first reports one, the reading step. */
const Activity: React.FunctionComponent = () => {
  const { t } = useTranslation('image-agent');
  const { thread } = useThreadHomeContext();
  const text = thread?.activity ?? t('status', { context: 'reading' });

  return (
    <Layout
      alignItems='start'
      autoFlow='column'
      gap='narrow'
      justifyContent='start'
    >
      <BubbleContent is='span'>
        <Working />
        <Animated.Text
          is='span'
          key={text}
          property='blur'
          split='word'
          stagger={40}
        >
          {text}
        </Animated.Text>
      </BubbleContent>
    </Layout>
  );
};

export { Activity };
