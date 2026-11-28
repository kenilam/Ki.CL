import React, { PropsWithChildren } from 'react';

// Context
import { Provider } from './context';

// Partials
import { Contents } from './contents';

const Player: React.FunctionComponent<PropsWithChildren> = ({ children }) => {
  return (
    <Provider>
      <Contents>{children}</Contents>
    </Provider>
  );
};

export { Player };
