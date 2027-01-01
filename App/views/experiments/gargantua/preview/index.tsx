import React, { Suspense } from 'react';

type Props = React.ComponentProps<
  (typeof import('gargantua/preview'))['Preview']
>;

const Contents = React.lazy(async () => {
  try {
    const { Preview } = await import('gargantua/preview');

    return { default: Preview };
  } catch (error) {
    // The card still shows, without its preview.
    console.warn(error);

    return {
      default: (_: Props) => {
        return null;
      },
    };
  }
});

const Preview: React.FunctionComponent<Props> = ({ motion }) => {
  return (
    <Suspense fallback={null}>
      <Contents motion={motion} />
    </Suspense>
  );
};

export { Preview };
