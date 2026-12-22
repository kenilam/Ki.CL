import React from 'react';

import * as Tb from 'react-icons/tb';

// Components
import { Badge, Layout } from 'design/components';

// Hooks
import { useResponsive, useTranslation } from 'design/hooks';

// Constants
import { POSTS, type Post } from '@/views/routes';

type Props = Pick<Post, 'to'>;

const Published: React.FunctionComponent<Props> = ({ to }) => {
  const { i18n, t } = useTranslation('blog');
  const { isNarrow } = useResponsive();
  const post = POSTS.find((each) => {
    return each.to === to;
  });

  if (!post) {
    return null;
  }

  const { format } = new Intl.DateTimeFormat(i18n.language, {
    day: 'numeric',
    month: isNarrow ? 'short' : 'long',
    timeZone: 'UTC',
    year: 'numeric',
  });

  return (
    <Layout
      alignItems='center'
      display='flex'
      gap='narrow'
      justifyContent='start'
      wrap
    >
      <span>
        <Badge
          dateTime={post.published}
          is='time'
          size='small'
          variant='secondary'
        >
          <Tb.TbClock title={t('published')} />
          {format(new Date(post.published))}
        </Badge>
        {post.modified ? (
          <Badge
            dateTime={post.modified}
            is='time'
            size='small'
            variant='secondary'
          >
            <Tb.TbEdit title={t('updated')} />
            {format(new Date(post.modified))}
          </Badge>
        ) : null}
      </span>
    </Layout>
  );
};

export { Published };
