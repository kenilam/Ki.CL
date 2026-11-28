import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Hooks
import { useGenerateContext } from './generate-context';
import { useSongsContext } from './songs-context';
import { useStageContext } from './stage-context';

type ContextValue = ReturnType<typeof useGenerateContext> &
  ReturnType<typeof useSongsContext> &
  ReturnType<typeof useStageContext>;

const Context = createContext<ContextValue | null>(null);

const KineticLightProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const generate = useGenerateContext();
  const songs = useSongsContext(generate);
  const stage = useStageContext();

  const value = { ...generate, ...songs, ...stage };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useKineticLightContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error(
      'useKineticLightContext needs the KineticLightProvider around it.'
    );
  }

  return context;
};

export { KineticLightProvider, useKineticLightContext };

export { toArrangedBeat } from './arrangement';
export { toBeat, type Style } from './beat';
export { lengthOf, type Note, type Piece } from './piece';
export { repairMusicXml } from './repair';
export { readScore, type Score } from './score';
export { readSong } from './song';
export { Allowance } from './generate-context/allowance';
export { Backdrop } from './stage-context/backdrop';
export { LENGTH, PIECE } from './stage-context/interstellar';
export { Scene } from './stage-context/scene';
export { Songs } from './songs-context/songs';
export { Item } from './songs-context/songs/item';
export { DEFAULT_SETTINGS, type Settings } from './stage-context/settings';

// For the slices that read another slice.
export type { useGenerateContext } from './generate-context';
