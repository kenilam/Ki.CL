import React, { Suspense } from 'react';

const Contents = React.lazy(async () => {
  try {
    const { Preview } = await import('color-swatches/preview');

    return { default: Preview };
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

const Preview: React.FunctionComponent = () => {
  return (
    <Suspense fallback={null}>
      <Contents />
    </Suspense>
  );
};

export { Preview };
