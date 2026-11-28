import React from 'react';

// Partials
import { Article } from './article';
import { DaylightHomeProvider } from './context';

/** The Earth as an ink drawing, lit by where the sun is now. */
const Contents: React.FunctionComponent = () => {
  return (
    <DaylightHomeProvider>
      <Article />
    </DaylightHomeProvider>
  );
};

export { Contents };
