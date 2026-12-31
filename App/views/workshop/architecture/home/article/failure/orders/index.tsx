import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { List } from 'design/components';

// Partials
import { Order } from './order';

// Constants
import { ORDERS } from './constants';

const Orders: React.FunctionComponent = () => {
  return (
    <List
      className={classNames(
        'kicl-max-inline-size-columns-6',
        'kicl-scroll-reveal'
      )}
      gap='narrower'
      listStyleType='disc'
    >
      {ORDERS.map((order) => {
        return <Order order={order} key={order} />;
      })}
    </List>
  );
};

export { Orders };
