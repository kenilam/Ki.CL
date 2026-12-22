import React from 'react';

// Components
import { List } from 'design/components';

// Partials
import { Step } from './step';

// Constants
import { STEPS } from '@/views/blog/ai-optimization/home/article/why/demo/constants';

const Steps: React.FunctionComponent = () => {
  return (
    <List autoFlow='row' gap='narrow' is='ol'>
      {STEPS.map((step) => {
        return <Step key={step} step={step} />;
      })}
    </List>
  );
};

export { Steps };
