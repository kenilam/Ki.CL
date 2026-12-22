import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { GotProvider } from './context';

// Partials
import {
  Caption,
  Figure,
  Stage,
} from '@/views/blog/ai-optimization/home/article/context';
import { Addresses } from './addresses';
import { Answer } from './answer';
import { Readers } from './readers';

const Demo: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');

  return (
    <GotProvider>
      <Figure>
        <Stage>
          <Addresses />
          <Readers />
          <Answer />
        </Stage>
        <Caption>{t('article.got.demo.caption')}</Caption>
      </Figure>
    </GotProvider>
  );
};

export { Demo };
