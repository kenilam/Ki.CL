import React from 'react';

import { List } from 'design/components';

import { POSTS } from '@/views/routes';

import { Post } from './post';

import { LATEST } from './constants';

const Posts: React.FunctionComponent = () => {
  return (
    <List gap='widest'>
      {POSTS.slice(0, LATEST).map(({ to }) => {
        return <Post key={to} to={to} />;
      })}
    </List>
  );
};

export { Posts };
