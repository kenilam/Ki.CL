import React from 'react';

import { Animated } from 'design/components';
import { useTranslation } from 'design/hooks';

import { useSeen } from '@/views/use-seen';
import { POSTS } from '@/views/routes';

import type { Props } from '@/views/home/blog/posts/post';

const Name: React.FunctionComponent<Props> = ({ to }) => {
  const { t } = useTranslation('blog');
  const { ref, seen } = useSeen<HTMLHeadingElement>();
  const post = POSTS.find((each) => {
    return each.to === to;
  });

  if (!post) {
    return null;
  }

  return (
    <Animated.Heading
      className='kicl-scroll-shift-wide'
      dense
      easing='ease-expo-out'
      hold
      in={seen}
      is='h3'
      lookLike='h1'
      property='slide-from-left'
      ref={ref}
      stagger={40}
    >
      {`[${t('title', { context: post.context })}](${to})`}
    </Animated.Heading>
  );
};

export { Name };
