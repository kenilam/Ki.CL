import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { List } from 'design/components';

// Partials
import { Chain } from './chain';

// Constants
import { CHAINS } from './constants';

const Chains: React.FunctionComponent = () => {
  return (
    <List
      className={classNames(
        'kicl-max-inline-size-columns-6',
        'kicl-scroll-reveal'
      )}
      gap='narrower'
      listStyleType='disc'
    >
      {CHAINS.map((context) => {
        return <Chain context={context} key={context} />;
      })}
    </List>
  );
};

export { Chains };
