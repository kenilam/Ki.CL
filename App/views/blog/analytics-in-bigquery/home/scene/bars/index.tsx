import React from 'react';

// Partials
import { Bar } from './bar';

// Constants
import { NAMES } from '@/views/blog/analytics-in-bigquery/home/scene/constants';

const Bars: React.FunctionComponent = () => {
  return (
    <>
      {NAMES.map((name) => {
        return <Bar name={name} key={name} />;
      })}
    </>
  );
};

export { Bars };
