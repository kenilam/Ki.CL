import React from 'react';

import * as Tb from 'react-icons/tb';

// Components
import { Button, CountBadge, PopoverTrigger } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';
import { useFilter } from '@/views/blog/context';

const Trigger: React.FunctionComponent = () => {
  const { i18n, t } = useTranslation('blog');
  const { tags } = useFilter();
  const list = new Intl.ListFormat(i18n.language, {
    type: 'disjunction',
  });
  const label = tags.length
    ? t('filter', {
        context: 'tags',
        tags: list.format(
          tags.map((tag) => {
            return t('tag', { context: tag });
          })
        ),
      })
    : t('filter');

  return (
    <CountBadge count={tags.length}>
      <PopoverTrigger asChild>
        <Button
          aria-label={label}
          className='kicl-border-radius-md'
          variant={tags.length ? 'primary' : 'secondary'}
        >
          <Tb.TbFilter />
        </Button>
      </PopoverTrigger>
    </CountBadge>
  );
};

export { Trigger };
