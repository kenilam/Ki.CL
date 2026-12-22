import React from 'react';

// Partials
import { Word } from './word';

// Constants
import { WORDS } from '@/views/blog/ai-optimization/home/scene/constants';

const Words: React.FunctionComponent = () => {
  return (
    <>
      {WORDS.map(({ y }) => {
        return <Word key={y} y={y} />;
      })}
    </>
  );
};

export { Words };
