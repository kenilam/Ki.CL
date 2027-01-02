import React from 'react';

// Components
import { List } from 'design/components';

// Partials
import { Step } from './step';

// Constants
import { STEPS } from './constants';

const Steps: React.FunctionComponent = () => {
  return (
    <List gap='narrower' is='ol' listStyleType='decimal'>
      {STEPS.map((step) => {
        return <Step key={step} step={step} />;
      })}
    </List>
  );
};

export { Steps };
