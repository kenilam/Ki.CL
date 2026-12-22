import React from 'react';

// Components
import { Segmented, SegmentedItem } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import {
  useWrongContext,
  type Case,
} from '@/views/blog/ai-optimization/home/article/wrong/demo/context';

// Constants
import { CASES } from '@/views/blog/ai-optimization/home/article/wrong/demo/constants';

const Cases: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');
  const { choice, setChoice } = useWrongContext();

  return (
    <Segmented
      aria-label={t('article.wrong.demo.case')}
      collapse='scroll'
      onValueChange={(value) => {
        setChoice(value as Case);
      }}
      value={choice}
    >
      {CASES.map((item) => {
        return (
          <SegmentedItem key={item} value={item}>
            {t(`article.wrong.demo.${item}`)}
          </SegmentedItem>
        );
      })}
    </Segmented>
  );
};

export { Cases };
