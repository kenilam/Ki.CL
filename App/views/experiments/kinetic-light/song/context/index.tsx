import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Context
import { useKineticLightContext } from '@/views/experiments/kinetic-light/context';

// Hooks
import { usePieceContext } from './piece-context';
import { useReadingContext } from './reading-context';

type ContextValue = ReturnType<typeof useKineticLightContext> &
  ReturnType<typeof usePieceContext> &
  ReturnType<typeof useReadingContext>;

const Context = createContext<ContextValue | null>(null);

const SongProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const parent = useKineticLightContext();
  const reading = useReadingContext();
  const piece = usePieceContext(reading);

  const value = { ...parent, ...reading, ...piece };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useSongContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error('useSongContext needs the SongProvider around it.');
  }

  return context;
};

export { SongProvider, useSongContext };

// For the slices that read another slice.
export type { useReadingContext } from './reading-context';
