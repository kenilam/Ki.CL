import React from 'react';

// Components
import { Segmented, SegmentedItem } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Hooks
import { useCycle } from '@/views/blog/ai-optimization/home/article/context';

// Context
import {
  useWritesContext,
  type View,
} from '@/views/blog/ai-optimization/home/article/writes/demo/context';

// Constants
import { VIEWS } from '@/views/blog/ai-optimization/home/article/writes/demo/constants';

const Views: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');
  const { view, setView } = useWritesContext();
  const { hold, ref } = useCycle({
    set: setView,
    value: view,
    values: VIEWS,
  });

  return (
    <Segmented
      aria-label={t('article.writes.demo.view')}
      onValueChange={(value) => {
        hold();
        setView(value as View);
      }}
      ref={ref}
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
