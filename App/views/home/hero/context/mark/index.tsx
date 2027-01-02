import React, { Suspense, useState } from 'react';

import classNames from 'classnames';

import { useHeroContext } from '@/views/home/hero/context';

import { CLASS_NAME } from './constants';

const Blob = React.lazy(async () => {
  const { Blob } = await import('./blob');

  return { default: Blob };
});

const Cubes = React.lazy(async () => {
  const { Cubes } = await import('./cubes');

  return { default: Cubes };
});

const Mark: React.FunctionComponent = () => {
  const [isMissing, setMissing] = useState(false);

  const { settle } = useHeroContext();

  const miss = () => {
    settle();
    setMissing(true);
  };

  return (
    <div
      aria-hidden
      className={classNames(
        CLASS_NAME,
        'kicl-aspect-ratio-square',
        'kicl-display-block',
        'kicl-inline-size-full',
        'kicl-margin-inline-auto',
        'kicl-max-inline-size-columns-3',
        'kicl-position-relative'
      )}
    >
      <Suspense fallback={null}>
        {isMissing ? <Cubes /> : <Blob onDrawn={settle} onMissing={miss} />}
      </Suspense>
    </div>
  );
};

export { Mark };
