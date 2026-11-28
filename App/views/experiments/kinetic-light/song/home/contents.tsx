import React from 'react';

// Partials
import { Picture } from './picture';
import { SongHomeProvider } from './context';

const Contents: React.FunctionComponent = () => {
  return (
    <SongHomeProvider>
      <Picture />
    </SongHomeProvider>
  );
};

export { Contents };
