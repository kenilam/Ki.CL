import React from 'react';

// Partials
import { Word } from './word';

// Constants
import { WORDS } from '@/views/blog/ai-optimization/home/scene/constants';

const Words: React.FunctionComponent = () => {
  return (
    <>
      {WORDS.map(({ program }) => {
        return <Word key={program} program={program} />;
      })}
    </>
  );
};

export { Words };
