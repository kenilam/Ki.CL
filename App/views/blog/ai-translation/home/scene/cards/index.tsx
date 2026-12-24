import React from 'react';

// Partials
import { Card } from './card';

// Constants
import { NAMES } from '@/views/blog/ai-translation/home/scene/constants';

const Cards: React.FunctionComponent = () => {
  return (
    <>
      {NAMES.map((name) => {
        return <Card name={name} key={name} />;
      })}
    </>
  );
};

export { Cards };
