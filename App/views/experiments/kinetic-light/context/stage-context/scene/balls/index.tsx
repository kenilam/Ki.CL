import React, { useMemo } from 'react';

// Context
import { useSceneContext } from '@/views/experiments/kinetic-light/context/stage-context/scene/context';

// Partials
import { Ball } from './ball';

// Paths
import { toTracks } from './path';

const Balls: React.FunctionComponent = () => {
  const { playhead, sheet } = useSceneContext();
  const tracks = useMemo(() => {
    return toTracks(sheet, playhead);
  }, [playhead, sheet]);

  return tracks.map((track, index) => {
    return <Ball key={index} place={index / tracks.length} track={track} />;
  });
};

export { Balls };
