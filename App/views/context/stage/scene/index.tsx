import React, { Suspense, useState } from 'react';

import classNames from 'classnames';

import { useStageContext } from '@/views/context/stage/context';
const Cubes = React.lazy(async () => {
  const { Cubes } = await import('./cubes');

  return { default: Cubes };
});

const Rods = React.lazy(async () => {
  const { Rods } = await import('./rods');

  return { default: Rods };
});

const CLASS_NAME = 'kicl--views--stage';

const Scene: React.FunctionComponent = () => {
  const [isMissing, setMissing] = useState(false);
  const { node } = useStageContext();

  const miss = () => {
    setMissing(true);
  };

  return (
    <div
      aria-hidden
      className={classNames(
        CLASS_NAME,
        'kicl-background-color-body',
        'kicl-inset-0',
        'kicl-pointer-events-none',
        'kicl-position-fixed',
        'kicl-print-hidden'
      )}
    >
      <div
        className={classNames(
          'kicl-inline-size-full',
          'kicl-margin-inline-auto',
          'kicl-max-inline-size-columns-12'
        )}
        ref={node}
      />
      <Suspense fallback={null}>
        {isMissing ? <Cubes /> : <Rods onMissing={miss} />}
      </Suspense>
    </div>
  );
};

export { Scene };
