import React from 'react';

// Partials
import { Page } from './page';
import { ThreadHomeProvider } from './context';
import { Reply } from './reply';

const Contents: React.FunctionComponent = () => {
  return (
    <ThreadHomeProvider>
      <Page />
      <Reply />
    </ThreadHomeProvider>
  );
};

export { Contents };
