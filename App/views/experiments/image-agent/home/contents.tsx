import React from 'react';

// Partials
import { Page } from './page';
import { ImageAgentHomeProvider } from './context';

/** `/experiments/image-agent`: a framed hero, then the article. */
const Contents: React.FunctionComponent = () => {
  return (
    <ImageAgentHomeProvider>
      <Page />
    </ImageAgentHomeProvider>
  );
};

export { Contents };
