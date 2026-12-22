import React from 'react';

// Partials
import { Sheet } from '@/views/blog/ai-optimization/home/scene/context';
import { Spinner } from './spinner';
import { Words } from './words';

// Constants
import { SHEET } from '@/views/blog/ai-optimization/home/scene/constants';

const X = SHEET.width / 2 + 0.2;

const Program: React.FunctionComponent = () => {
  return (
    <Sheet at={[X, -0.25, -0.5]} colour='stone'>
      <Spinner />
      <Words />
    </Sheet>
  );
};

export { Program };
