import React from 'react';

// Components
import { Segmented, SegmentedItem } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Hooks
import { useCycle } from '@/views/blog/ai-optimization/home/article/context';

// Context
import {
  useGotContext,
  type Reader,
} from '@/views/blog/ai-optimization/home/article/got/demo/context';

// Constants
import { READERS } from '@/views/blog/ai-optimization/home/article/got/demo/constants';

const Readers: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');
  const { reader, setReader } = useGotContext();
  const { hold, ref } = useCycle({
    set: setReader,
    value: reader,
    values: READERS,
  });

  return (
    <Segmented
      aria-label={t('article.got.demo.reader')}
      onValueChange={(value) => {
        hold();
        setReader(value as Reader);
      }}
      ref={ref}
      value={reader}
    >
      {READERS.map((item) => {
        return (
          <SegmentedItem key={item} value={item}>
            {t(`article.got.demo.${item}`)}
          </SegmentedItem>
        );
      })}
    </Segmented>
  );
};

export { Readers };
