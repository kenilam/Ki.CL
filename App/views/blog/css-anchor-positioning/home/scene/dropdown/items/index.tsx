import React from 'react';

// Partials
import { Item } from './item';

// Constants
import { ROWS } from './constants';

const Items: React.FunctionComponent = () => {
  return (
    <>
      {ROWS.map(({ y }) => {
        return <Item key={y} y={y} />;
      })}
    </>
  );
};

export { Items };
