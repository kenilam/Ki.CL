import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { WhyProvider } from './context';

// Partials
import {
  Caption,
  Figure,
  Stage,
} from '@/views/blog/ai-optimization/home/article/context';
import { Reader } from './reader';
import { Steps } from './steps';

const Demo: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');

  return (
    <WhyProvider>
      <Figure>
        <Stage>
          <Reader />
          <Steps />
        </Stage>
        <Caption>{t('article.why.demo.caption')}</Caption>
      </Figure>
    </WhyProvider>
  );
};

export { Demo };
