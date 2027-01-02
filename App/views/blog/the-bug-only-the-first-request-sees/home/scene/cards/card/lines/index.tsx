import React from 'react';

// Partials
import { Line } from './line';

// Constants
import { LINES } from '@/views/blog/the-bug-only-the-first-request-sees/home/scene/cards/constants';

const Lines: React.FunctionComponent = () => {
  return LINES.map((line) => {
    return <Line {...line} key={line.y} />;
  });
};

export { Lines };
