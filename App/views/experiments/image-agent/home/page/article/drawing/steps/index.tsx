import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { List } from 'design/components';

// Partials
import { Step } from './step';

// Constants
import { STEPS } from './constants';

const Steps: React.FunctionComponent = () => {
  return (
    <List
      className={classNames(
        'kicl-max-inline-size-columns-6',
        'kicl-scroll-reveal'
      )}
      gap='narrower'
      is='ol'
      listStyleType='decimal'
    >
      {STEPS.map((context) => {
        return <Step context={context} key={context} />;
      })}
    </List>
  );
};

export { Steps };
