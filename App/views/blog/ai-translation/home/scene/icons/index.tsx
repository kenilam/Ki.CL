import React from 'react';

// Partials
import { Icon } from './icon';

// Constants
import { NAMES } from '@/views/blog/ai-translation/home/scene/constants';

const Icons: React.FunctionComponent = () => {
  return (
    <>
      {NAMES.map((name) => {
        return <Icon name={name} key={name} />;
      })}
    </>
  );
};

export { Icons };
