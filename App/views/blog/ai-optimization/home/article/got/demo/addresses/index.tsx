import React from 'react';

// Components
import { Segmented, SegmentedItem } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useGotContext } from '@/views/blog/ai-optimization/home/article/got/demo/context';

// Constants
import { TO } from '@/views/blog/ai-optimization/constants';
import { NOWHERE } from '@/views/blog/ai-optimization/home/article/got/demo/constants';
import { POSTS } from '@/views/routes';

const Addresses: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');
  const { address, setAddress } = useGotContext();

  return (
    <Segmented
      aria-label={t('article.got.demo.address')}
      collapse='scroll'
      dir='ltr'
      onValueChange={setAddress}
      value={address}
    >
      {POSTS.filter(({ to }) => {
        return to !== TO;
      }).map(({ to }) => {
        return (
          <SegmentedItem key={to} value={to}>
            {to}
          </SegmentedItem>
        );
      })}
      <SegmentedItem value={NOWHERE}>{NOWHERE}</SegmentedItem>
    </Segmented>
  );
};

export { Addresses };
