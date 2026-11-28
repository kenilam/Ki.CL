import React, { PropsWithChildren } from 'react';

// Catalog
import {
  VisualiserProvider,
  keyOf,
} from '@/views/experiments/music-visualiser/context';

// Context
import { useTrackContext } from '@/views/experiments/music-visualiser/group/type/track/context';

/** The picture answers to the track playing and hands its canvas to the clip. */
const PictureProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const { analyser, control, setStage, track } = useTrackContext();

  return (
    <VisualiserProvider
      analyser={analyser}
      onCanvas={setStage}
      playing={control.playing}
      track={keyOf(track)}
    >
      {children}
    </VisualiserProvider>
  );
};

export { PictureProvider };
