import React from 'react';

// Components
import { Checkbox, ListItem } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Constants
import type { TAGS } from '@/views/blog/let-the-browser-run-your-search-form/home/article/tick/demo/tags/constants';

type Props = { tag: (typeof TAGS)[number] };

const Tag: React.FunctionComponent<Props> = ({ tag }) => {
  const { t } = useTranslation('blog');

  return (
    <ListItem>
      <Checkbox name='tag' value={tag}>
        {t('tag', { context: tag })}
      </Checkbox>
    </ListItem>
  );
};

export { Tag };
