import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  type PropsWithChildren,
} from 'react';

// Context
import { useKineticLightContext } from '@/views/experiments/kinetic-light/context';

// Song
import { clock, playing } from '@/views/experiments/kinetic-light/song/clock';
import {
  usePieceContext,
  useSongContext,
} from '@/views/experiments/kinetic-light/song/context';
import { settingsOf } from '@/views/experiments/kinetic-light/song/settings';

type ContextValue = ReturnType<typeof useKineticLightContext> & {
  ready: boolean;
};

const Context = createContext<ContextValue | null>(null);

// Puts this song on kinetic light's stage while the page is open.
const SongHomeProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const parent = useKineticLightContext();
  const { setStage, stage } = parent;
  const { piece, score } = usePieceContext();
  const arrangement = useSongContext().song?.arrangement;

  const settings = useMemo(() => {
    return settingsOf(arrangement);
  }, [arrangement]);

  const sections = useMemo(() => {
    return (
      arrangement?.sections.map(({ from }) => {
        return from;
      }) ?? []
    );
  }, [arrangement]);

  useEffect(() => {
    if (!score) {
      return;
    }

    setStage({ clock, piece, playing, score, sections, settings });

    return () => {
      setStage(null);
    };
  }, [piece, score, sections, setStage, settings]);

  const value = { ...parent, ready: stage?.piece === piece };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useSongHomeContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error('useSongHomeContext needs the song page around it.');
  }

  return context;
};

export { SongHomeProvider, useSongHomeContext };
