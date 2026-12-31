import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { List } from 'design/components';

// Partials
import { Check } from './check';

// Constants
import { CHECKS } from './constants';

const Checks: React.FunctionComponent = () => {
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
      {CHECKS.map((context) => {
        return <Check context={context} key={context} />;
      })}
    </List>
  );
};

export { Checks };
