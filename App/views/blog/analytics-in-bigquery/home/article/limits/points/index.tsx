import React from 'react';

// Components
import { List } from 'design/components';

// Partials
import { Point } from './point';

// Constants
import { POINTS } from './constants';

const Points: React.FunctionComponent = () => {
  return (
    <List
      className='kicl-max-inline-size-columns-6'
      gap='narrow'
      listStyleType='disc'
    >
      {POINTS.map((point) => {
        return <Point point={point} key={point} />;
      })}
    </List>
  );
};

export { Points };
