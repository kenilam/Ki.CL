import React from 'react';

import { Contents } from './contents';

import { HeroProvider } from './context';

const Hero: React.FunctionComponent = () => {
  return (
    <HeroProvider>
      <Contents />
    </HeroProvider>
  );
};

export { Hero };
