import React from 'react';

// Components
import { List } from 'design/components';

// Partials
import { Time } from './time';

// Constants
import { TIMES } from './constants';

const Times: React.FunctionComponent = () => {
  return (
    <List gap='narrower' listStyleType='disc'>
      {TIMES.map((time) => {
        return <Time key={time} time={time} />;
      })}
    </List>
  );
};

export { Times };
