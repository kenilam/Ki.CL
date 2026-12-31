import React from 'react';

// Components
import { List } from 'design/components';

// Hooks
import { useMatches } from '@/views/blog/home/context';

// Partials
import { Post } from './post';

const Posts: React.FunctionComponent = () => {
  const matches = useMatches();

  return (
    <List fill={6} gap='normal'>
      {matches.map(({ to }) => {
        return <Post key={to} to={to} />;
      })}
    </List>
  );
};

export { Posts };
