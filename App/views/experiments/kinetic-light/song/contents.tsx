import React from 'react';

// Routes
import { Outlet } from 'design/router';

// Context
import { SongProvider } from './context';

// Partials
import { Player } from './player';

const Contents: React.FunctionComponent = () => {
  return (
    <SongProvider>
      <Player>
        <Outlet />
      </Player>
    </SongProvider>
  );
};

export { Contents };
