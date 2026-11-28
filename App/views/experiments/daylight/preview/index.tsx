import React from 'react';

import { Orb } from '@/views/experiments/daylight/context';

import { PreviewProvider } from './context';

const Preview: React.FunctionComponent = () => {
  return (
    <PreviewProvider>
      <Orb />
    </PreviewProvider>
  );
};

export { Preview };
