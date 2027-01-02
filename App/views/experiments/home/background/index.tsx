import React, { Suspense } from 'react';

// Context
import { Reveal } from '@/views/context';
import { useHomeContext } from '@/views/experiments/home/context';

const Scene = React.lazy(async () => {
  const { Scene } = await import('./scene');

  return { default: Scene };
});

type Props = Pick<React.ComponentProps<typeof Reveal>, 'children'>;

/** The rods behind the page, and the page, which waits for them. */
const Background: React.FunctionComponent<Props> = ({ children }) => {
  const { ready } = useHomeContext();

  return (
    <>
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
      <Reveal in={ready}>{children}</Reveal>
    </>
  );
};

export { Background };
