import React from 'react';

// Context
import { useGotContext } from '@/views/blog/ai-optimization/home/article/got/demo/context';

// Partials
import { Body } from '@/views/blog/ai-optimization/home/article/context';
import { Drew } from './drew';
import { Held } from './held';

const BODIES = { browser: <Drew />, program: <Held /> };

const Answer: React.FunctionComponent = () => {
  const { reader } = useGotContext();

  return <Body>{BODIES[reader]}</Body>;
};

export { Answer };
