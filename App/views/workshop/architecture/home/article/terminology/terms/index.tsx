import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { List } from 'design/components';

// Partials
import { Term } from './term';

// Constants
import { TERMS } from './constants';

const Terms: React.FunctionComponent = () => {
  return (
    <List
      className={classNames(
        'kicl-max-inline-size-columns-6',
        'kicl-scroll-reveal'
      )}
      gap='narrower'
      listStyleType='disc'
    >
      {TERMS.map((term) => {
        return <Term term={term} key={term} />;
      })}
    </List>
  );
};

export { Terms };
