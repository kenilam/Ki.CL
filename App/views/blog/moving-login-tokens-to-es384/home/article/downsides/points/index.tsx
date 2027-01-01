import React from 'react';

// Components
import { List } from 'design/components';

// Partials
import { Point } from './point';

// Constants
import { POINTS } from './constants';

const Points: React.FunctionComponent = () => {
  return (
    <List gap='normal' listStyleType='disc'>
      {POINTS.map((point) => {
        return <Point key={point} point={point} />;
      })}
    </List>
  );
};

export { Points };
