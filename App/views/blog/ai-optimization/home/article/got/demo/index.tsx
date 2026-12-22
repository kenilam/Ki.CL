import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { GotProvider } from './context';

// Partials
import {
  Bar,
  Caption,
  Figure,
  Stage,
} from '@/views/blog/ai-optimization/home/article/context';
import { Answer } from './answer';
import { Readers } from './readers';
import { Status } from './status';

const Demo: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');

  return (
    <GotProvider>
      <Figure>
        <Stage>
          <Bar>
            <Status />
            <Readers />
          </Bar>
          <Answer />
        </Stage>
        <Caption>{t('article.got.demo.caption')}</Caption>
      </Figure>
    </GotProvider>
  );
};

export { Demo };
