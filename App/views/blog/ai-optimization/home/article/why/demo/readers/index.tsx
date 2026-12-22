import React from 'react';

// Components
import { Segmented, SegmentedItem } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import {
  useWhyContext,
  type Reader,
} from '@/views/blog/ai-optimization/home/article/why/demo/context';

// Constants
import { READERS } from '@/views/blog/ai-optimization/home/article/why/demo/constants';

const Readers: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');
  const { reader, setReader } = useWhyContext();

  return (
    <Segmented
      aria-label={t('article.why.demo.reader')}
      collapse='scroll'
      onValueChange={(value) => {
        setReader(value as Reader);
      }}
      value={reader}
    >
      {Object.keys(READERS).map((item) => {
        return (
          <SegmentedItem key={item} value={item}>
            {t(`article.why.demo.${item as Reader}`)}
          </SegmentedItem>
        );
      })}
    </Segmented>
  );
};

export { Readers };
