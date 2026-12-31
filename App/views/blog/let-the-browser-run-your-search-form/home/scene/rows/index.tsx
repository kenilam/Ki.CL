import React from 'react';

// Partials
import { Row } from './row';

// Constants
import { ROWS } from '@/views/blog/let-the-browser-run-your-search-form/home/scene/constants';

const Rows: React.FunctionComponent = () => {
  return ROWS.map(({ y }) => {
    return <Row key={y} y={y} />;
  });
};

export { Rows };
