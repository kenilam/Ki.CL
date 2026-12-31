import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { List } from 'design/components';

// Partials
import { Timeout } from './timeout';

// Constants
import { TIMEOUTS } from './constants';

const Timeouts: React.FunctionComponent = () => {
  return (
    <List
      className={classNames(
        'kicl-max-inline-size-columns-6',
        'kicl-scroll-reveal'
      )}
      gap='narrower'
      listStyleType='disc'
    >
      {TIMEOUTS.map((context) => {
        return <Timeout context={context} key={context} />;
      })}
    </List>
  );
};

export { Timeouts };
