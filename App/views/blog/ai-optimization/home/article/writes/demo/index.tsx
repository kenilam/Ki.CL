import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { WritesProvider } from './context';

// Partials
import {
  Bar,
  Caption,
  Figure,
  Stage,
} from '@/views/blog/ai-optimization/home/article/context';
import { Answer } from './answer';
import { Status } from './status';
import { Views } from './views';

const Demo: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');

  return (
    <WritesProvider>
      <Figure>
        <Stage>
          <Bar>
            <Status />
            <Views />
          </Bar>
          <Answer />
        </Stage>
        <Caption>{t('article.writes.demo.caption')}</Caption>
      </Figure>
    </WritesProvider>
  );
};

export { Demo };
