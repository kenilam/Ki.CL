import React from 'react';

// Libraries
import classNames from 'classnames';

// Constants
import { LOOKS } from '@/views/blog/looks';
import { POSTS, type Post } from '@/views/routes';

type Props = Pick<Post, 'to'>;

const Slot: React.FunctionComponent<Props> = ({ to }) => {
  const post = POSTS.find((each) => {
    return each.to === to;
  });

  if (!post) {
    return null;
  }

  return (
    <span
      aria-hidden
      className={classNames(
        'kicl-align-self-center',
        'kicl-aspect-ratio-square',
        'kicl-grid-row-span-4'
      )}
      data-look={LOOKS[post.context]}
    />
  );
};

export { Slot };
