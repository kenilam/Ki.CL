import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { WrongProvider } from './context';

// Partials
import {
  Caption,
  Figure,
  Stage,
} from '@/views/blog/ai-optimization/home/article/context';
import { Again } from './again';
import { Cases } from './cases';
import { Ends } from './ends';
import { Window } from './window';

const Demo: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');

  return (
    <WrongProvider>
      <Figure>
        <Stage>
          <Cases />
          <Window />
          <Ends />
          <Again />
        </Stage>
        <Caption>{t('article.wrong.demo.caption')}</Caption>
      </Figure>
    </WrongProvider>
  );
};

export { Demo };
