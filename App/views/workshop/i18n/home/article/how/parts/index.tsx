import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { List } from 'design/components';

// Partials
import { Part } from './part';

// Constants
import { PARTS } from './constants';

const Parts: React.FunctionComponent = () => {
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
      {PARTS.map((part) => {
        return <Part part={part} key={part} />;
      })}
    </List>
  );
};

export { Parts };
