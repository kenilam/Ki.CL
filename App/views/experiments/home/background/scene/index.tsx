import React, { Suspense, useState } from 'react';

const Cubes = React.lazy(async () => {
  const { Cubes } = await import('./cubes');

  return { default: Cubes };
});

const Rods = React.lazy(async () => {
  const { Rods } = await import('./rods');

  return { default: Rods };
});

const Scene: React.FunctionComponent = () => {
  const [isMissing, setMissing] = useState(false);

  const miss = () => {
    setMissing(true);
  };

  return (
    <Suspense fallback={null}>
      {isMissing ? <Cubes /> : <Rods onMissing={miss} />}
    </Suspense>
  );
};

export { Scene };
