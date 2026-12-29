import React from 'react';

// Components
import { List } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import { Tag } from './tag';

// Constants
import { POSTS, type Post } from '@/views/routes';

type Props = Pick<Post, 'to'>;

const Tags: React.FunctionComponent<Props> = ({ to }) => {
  const { t } = useTranslation('blog');
  const post = POSTS.find((each) => {
    return each.to === to;
  });

  if (!post) {
    return null;
  }

  return (
    <List
      alignItems='center'
      aria-label={t('tags')}
      display='flex'
      gap='narrower'
      wrap
    >
      {post.tags.map((tag) => {
        return <Tag key={tag} tag={tag} />;
      })}
    </List>
  );
};

export { Tags };
