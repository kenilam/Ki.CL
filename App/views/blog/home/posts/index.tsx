import React from 'react';

// Components
import { List } from 'design/components';

// Hooks
import { useResponsive } from 'design/hooks';
import { useMatches } from '@/views/blog/home/context';

// Partials
import { Post } from './post';

const FILLS = {
  true: 12,
  false: 6,
} as const;

const Posts: React.FunctionComponent = () => {
  const { isNormal } = useResponsive();
  const matches = useMatches();

  return (
    <List fill={FILLS[String(isNormal)]} gap='normal'>
      {matches.map(({ to }) => {
        return <Post key={to} to={to} />;
      })}
    </List>
  );
};

export { Posts };
