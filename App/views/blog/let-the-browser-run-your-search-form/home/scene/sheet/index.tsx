import React from 'react';

// Views
import { GLOSS, useColours, usePlate, useRim } from '@/views/blog/context';

// Constants
import { SHEET } from '@/views/blog/let-the-browser-run-your-search-form/home/scene/constants';

const Sheet: React.FunctionComponent = () => {
  const geometry = usePlate(SHEET);
  const { paper } = useColours();
  const rim = useRim();

  return (
    <mesh castShadow geometry={geometry} receiveShadow>
      <meshPhysicalMaterial onBeforeCompile={rim} {...GLOSS} color={paper} />
    </mesh>
  );
};

export { Sheet };
