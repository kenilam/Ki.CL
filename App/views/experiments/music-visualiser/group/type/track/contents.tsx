import React from 'react';

// Partials
import { Article } from './article';
import { TrackProvider } from './context';

/** `/:id` - the track the URL names, its audio and its picture. */
const Contents: React.FunctionComponent = () => {
  return (
    <TrackProvider>
      <Article />
    </TrackProvider>
  );
};

export { Contents };
