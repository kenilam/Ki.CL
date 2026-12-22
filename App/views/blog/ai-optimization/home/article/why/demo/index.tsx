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
import { Ends } from './ends';
import { Readers } from './readers';
import { Steps } from './steps';

const Demo: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');

  return (
    <WhyProvider>
      <Figure>
        <Stage>
          <Readers />
          <Steps />
          <Ends />
        </Stage>
        <Caption>{t('article.why.demo.caption')}</Caption>
      </Figure>
    </WhyProvider>
  );
};

export { Demo };
