import React from 'react';

// Partials
import { Tooth } from './tooth';

// Constants
import { TEETH } from '@/views/blog/moving-login-tokens-to-es384/home/scene/key/constants';

const Teeth: React.FunctionComponent = () => {
  return TEETH.map((tooth, index) => {
    return <Tooth {...tooth} index={index} key={tooth.x} />;
  });
};

export { Teeth };
