import React from 'react';

// Partials
import { Line } from './line';

// Constants
import { LINES } from '@/views/blog/why-the-first-request-came-back-in-english/home/scene/cards/constants';

const Lines: React.FunctionComponent = () => {
  return LINES.map((line) => {
    return <Line {...line} key={line.y} />;
  });
};

export { Lines };
