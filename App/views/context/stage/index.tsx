import React from 'react';

import { Reveal } from '@/views/context';

import { useStageContext } from './context';
import { Scene } from './scene';

type Props = Pick<React.ComponentProps<typeof Reveal>, 'children'>;

/** The graphic behind a page, and the page, which waits for it. */
const Stage: React.FunctionComponent<Props> = ({ children }) => {
  const { ready } = useStageContext();

  return (
    <>
      <Scene />
      <Reveal in={ready}>{children}</Reveal>
    </>
  );
};

export { Stage };
