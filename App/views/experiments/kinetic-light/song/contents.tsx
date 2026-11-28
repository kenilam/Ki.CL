import React from 'react';

// Routes
import { Outlet } from 'design/router';

// Partials
import { Player } from './player';

const Contents: React.FunctionComponent = () => {
  return (
    <Player>
      <Outlet />
    </Player>
  );
};

export { Contents };
