import React from 'react';

// Partials
import { Card } from './card';

// Constants
import { CARDS } from './constants';

const Cards: React.FunctionComponent = () => {
  return CARDS.map((card) => {
    return <Card {...card} key={card.x} />;
  });
};

export { Cards };
