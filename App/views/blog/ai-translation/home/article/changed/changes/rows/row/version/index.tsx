import React from 'react';

// Components
import { Layout, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useChangesContext } from '@/views/blog/ai-translation/home/article/changed/changes/context';

// Constants
import type { Change } from '@/views/blog/ai-translation/home/article/changed/changes/constants';

type Props = { change: Change; side: 'after' | 'before' };

const Version: React.FunctionComponent<Props> = ({ change, side }) => {
  const { t } = useTranslation('ai-translation');
  const { tag } = useChangesContext();

  const edits = {
    after: <Text is='ins'>{change.after}</Text>,
    before: <Text is='del'>{change.before}</Text>,
  };

  return (
    <Layout autoFlow='row' gap='narrower' justifyItems='start'>
      <div>
        <Text is='span' lang={tag}>
          {change.start}
          {edits[side]}
          {change.end}
        </Text>
        <Text is='span' lookLike='small' variant='secondary'>
          {t(`article.changed.${side}`, { context: change.context })}
        </Text>
      </div>
    </Layout>
  );
};

export { Version };
