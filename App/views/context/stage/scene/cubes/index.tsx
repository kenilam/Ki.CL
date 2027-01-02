import React from 'react';

import { Cubes as Origin } from '@/views/context';
import { useStageContext } from '@/views/context/stage/context';
import { usePose } from '@/views/context/stage/pose';

const Cubes: React.FunctionComponent = () => {
  const { settle } = useStageContext();
  const toPose = usePose();

  return <Origin onDrawn={settle} toPose={toPose} />;
};

export { Cubes };
