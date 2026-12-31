import React, { Suspense } from 'react';

const Contents = React.lazy(async () => {
  const { Contents } = await import('./contents');

  return { default: Contents };
});

// The list is readable without its scenes, so nothing waits for them.
const Scenes: React.FunctionComponent = () => {
  return (
    <Suspense fallback={null}>
      <Contents />
    </Suspense>
  );
};

export { Scenes };
