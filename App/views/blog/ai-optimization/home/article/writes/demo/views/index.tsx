import React from 'react';

// Components
import { Segmented, SegmentedItem } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import {
  useWritesContext,
  type View,
} from '@/views/blog/ai-optimization/home/article/writes/demo/context';

// Constants
import { VIEWS } from '@/views/blog/ai-optimization/home/article/writes/demo/constants';

const Views: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');
  const { answers, setView, view } = useWritesContext();

  if (!answers) {
    return null;
  }

  return (
    <Segmented
      aria-label={t('article.writes.demo.view')}
      onValueChange={(value) => {
        setView(value as View);
      }}
      value={view}
    >
      {VIEWS.map((item) => {
        return (
          <SegmentedItem key={item} value={item}>
            {t(`article.writes.demo.${item}`)}
          </SegmentedItem>
        );
      })}
    </Segmented>
  );
};

export { Views };
