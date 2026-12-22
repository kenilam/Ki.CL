import React from 'react';

// Partials
import { Page } from './page';
import { ThreadHomeProvider } from './context';
import { Reply } from './reply';
import { Title } from './title';

const Contents: React.FunctionComponent = () => {
  return (
    <ThreadHomeProvider>
      <Title />
      <Page />
      <Reply />
    </ThreadHomeProvider>
  );
};

export { Contents };
