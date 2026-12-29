import React from 'react';

// Components
import { List } from 'design/components';

// Hooks
import { useFilter } from '@/views/blog/context';
import { useMatches } from '@/views/blog/home/context';

// Partials
import { Placeholders } from './placeholders';
import { Post } from './post';

const Posts: React.FunctionComponent = () => {
  const { filtered } = useFilter();
  const matches = useMatches();

  return (
    <List fill={6} gap='normal'>
      {matches.map(({ to }) => {
        return <Post key={to} to={to} />;
      })}
      {filtered ? null : <Placeholders />}
    </List>
  );
};

export { Posts };
