import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { WrongProvider } from './context';

// Partials
import {
  Bar,
  Caption,
  Figure,
  Stage,
} from '@/views/blog/ai-optimization/home/article/context';
import { Case } from './case';
import { Pause } from './pause';
import { Window } from './window';

const Demo: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');

  return (
    <WrongProvider>
      <Figure>
        <Stage>
          <Bar>
            <Case />
            <Pause />
          </Bar>
          <Window />
        </Stage>
        <Caption>{t('article.wrong.demo.caption')}</Caption>
      </Figure>
    </WrongProvider>
  );
};

export { Demo };
