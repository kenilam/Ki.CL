import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { List } from 'design/components';

// Partials
import { Need } from './need';

// Constants
import { NEEDS } from './constants';

const Needs: React.FunctionComponent = () => {
  return (
    <List
      className={classNames(
        'kicl-max-inline-size-columns-6',
        'kicl-scroll-reveal'
      )}
      gap='narrower'
      listStyleType='disc'
    >
      {NEEDS.map((need) => {
        return <Need need={need} key={need} />;
      })}
    </List>
  );
};

export { Needs };
