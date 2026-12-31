import React from 'react';

import classNames from 'classnames';

import { Text } from 'design/components';
import { useTranslation } from 'design/hooks';

import { POSTS } from '@/views/routes';

import type { Props } from '@/views/home/blog/posts/post';

const Published: React.FunctionComponent<Props> = ({ to }) => {
  const { i18n } = useTranslation();
  const post = POSTS.find((each) => {
    return each.to === to;
  });

  if (!post) {
    return null;
  }

  const { format } = new Intl.DateTimeFormat(i18n.language, {
    dateStyle: 'long',
    timeZone: 'UTC',
  });

  return (
    <Text
      className={classNames(
        'kicl-font-family-mono',
        'kicl-scroll-shift-narrow'
      )}
      dateTime={post.published}
      is='time'
      variant='secondary'
    >
      {format(new Date(post.published))}
    </Text>
  );
};

export { Published };
