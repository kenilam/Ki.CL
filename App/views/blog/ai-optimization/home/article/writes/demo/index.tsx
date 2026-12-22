import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { WritesProvider } from './context';

// Partials
import {
  Caption,
  Figure,
  Stage,
} from '@/views/blog/ai-optimization/home/article/context';
import { Answer } from './answer';
import { Ask } from './ask';
import { Views } from './views';

const Demo: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');

  return (
    <WritesProvider>
      <Figure>
        <Stage>
          <Ask />
          <Views />
          <Answer />
        </Stage>
        <Caption>{t('article.writes.demo.caption')}</Caption>
      </Figure>
    </WritesProvider>
  );
};

export { Demo };
