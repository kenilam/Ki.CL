import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';
import { useFilter } from '@/views/blog/context';
import { useMatches } from '@/views/blog/home/context';

// The count is for a screen reader, since the list shows it. An empty list says so to everyone.
const Status: React.FunctionComponent = () => {
  const { t } = useTranslation('blog');
  const { filtered } = useFilter();
  const { length: count } = useMatches();

  return (
    <Text
      className={classNames({ 'kicl-hidden': count })}
      dense
      is='p'
      role='status'
    >
      {filtered ? t('matches', { count }) : null}
    </Text>
  );
};

export { Status };
