import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { List } from 'design/components';

// Partials
import { Reason } from './reason';

// Constants
import { REASONS } from './constants';

const Reasons: React.FunctionComponent = () => {
  return (
    <List
      className={classNames(
        'kicl-max-inline-size-columns-6',
        'kicl-scroll-reveal'
      )}
      gap='narrower'
      listStyleType='disc'
    >
      {REASONS.map((reason) => {
        return <Reason reason={reason} key={reason} />;
      })}
    </List>
  );
};

export { Reasons };
