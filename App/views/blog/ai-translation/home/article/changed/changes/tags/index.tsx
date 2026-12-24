import React from 'react';

// Components
import { Segmented, SegmentedItem } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useChangesContext } from '@/views/blog/ai-translation/home/article/changed/changes/context';

// Constants
import {
  TAGS,
  type Tag,
} from '@/views/blog/ai-translation/home/article/changed/changes/constants';

const Tags: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-translation');
  const { setTag, tag } = useChangesContext();

  return (
    <Segmented
      aria-label={t('article.changed.language')}
      onValueChange={(value) => {
        setTag(value as Tag);
      }}
      value={tag}
    >
      {TAGS.map((item) => {
        return (
          <SegmentedItem key={item} value={item}>
            {t('article.changed.language', { context: item })}
          </SegmentedItem>
        );
      })}
    </Segmented>
  );
};

export { Tags };
