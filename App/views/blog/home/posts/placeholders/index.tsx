import React from 'react';

// Partials
import { Placeholder } from './placeholder';

// Constants
import { POSTS } from '@/views/routes';

// The list has two columns: one placeholder ends a row an odd post leaves open, and two make a row of their own.
const Placeholders: React.FunctionComponent = () => {
  return (
    <>
      <Placeholder />
      {POSTS.length % 2 ? null : <Placeholder />}
    </>
  );
};

export { Placeholders };
