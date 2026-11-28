import React, { PropsWithChildren } from 'react';

// Context
import { PlayerProvider } from './context';

// Partials
import { Contents } from './contents';

const Player: React.FunctionComponent<PropsWithChildren> = ({ children }) => {
  return (
    <PlayerProvider>
      <Contents>{children}</Contents>
    </PlayerProvider>
  );
};

export { Player };
