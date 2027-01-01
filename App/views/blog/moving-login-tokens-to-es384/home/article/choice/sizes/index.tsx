import React from 'react';

// Components
import { List } from 'design/components';

// Partials
import { Size } from './size';

// Constants
import { SIZES } from './constants';

const Sizes: React.FunctionComponent = () => {
  return (
    <List gap='narrower' listStyleType='disc'>
      {SIZES.map((size) => {
        return <Size key={size} size={size} />;
      })}
    </List>
  );
};

export { Sizes };
