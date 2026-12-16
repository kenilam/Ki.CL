import React, { Suspense, type PropsWithChildren } from 'react';

// Components
import { Spinner } from 'design/components';

// Hooks
import { useResponsive } from 'design/hooks';

const VERSIONS = {
  false: React.lazy(async () => {
    const { Default } = await import('./default');

    return { default: Default };
  }),
  true: React.lazy(async () => {
    const { Narrow } = await import('./narrow');

    return { default: Narrow };
  }),
};

const Pair: React.FunctionComponent<PropsWithChildren> = ({ children }) => {
  const { isWider } = useResponsive();

  const Version = VERSIONS[String(isWider) as 'false' | 'true'];

  return (
    <Suspense fallback={<Spinner position='inline' />}>
      <Version>{children}</Version>
    </Suspense>
  );
};

export { Pair };
