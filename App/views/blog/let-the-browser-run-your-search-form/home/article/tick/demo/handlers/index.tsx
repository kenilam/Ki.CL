import React from 'react';

// Components
import { List } from 'design/components';

// Partials
import { Handler } from './handler';

// Constants
import { HANDLERS } from './constants';

const Handlers: React.FunctionComponent = () => {
  return (
    <List gap='narrower'>
      {HANDLERS.map((handler) => {
        return <Handler handler={handler} key={handler} />;
      })}
    </List>
  );
};

export { Handlers };
