import React, { Suspense } from 'react';

const Contents = React.lazy(async () => {
  try {
    const { Plate } = await import('daylight/plate');

    return { default: Plate };
  } catch (error) {
    // The card still shows, without its preview.
    console.warn(error);

    return {
      default: () => {
        return null;
      },
    };
  }
});

const Plate: React.FunctionComponent = () => {
  return (
    <Suspense fallback={null}>
      <Contents />
    </Suspense>
  );
};

export { Plate };
