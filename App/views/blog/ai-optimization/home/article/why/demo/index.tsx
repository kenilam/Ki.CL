import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { WhyProvider } from './context';

// Partials
import {
  Bar,
  Caption,
  Figure,
  Stage,
} from '@/views/blog/ai-optimization/home/article/context';
import { Pause } from './pause';
import { Reader } from './reader';
import { Steps } from './steps';

const Demo: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');

  return (
    <WhyProvider>
      <Figure>
        <Stage>
          <Bar>
            <Reader />
            <Pause />
          </Bar>
          <Steps />
        </Stage>
        <Caption>{t('article.why.demo.caption')}</Caption>
      </Figure>
    </WhyProvider>
  );
};

export { Demo };
