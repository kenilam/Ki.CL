import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Context
import { useSongContext } from '@/views/experiments/kinetic-light/song/context';

// Hooks
import { useArrangerContext } from './arranger-context';
import { useTransportContext } from './transport-context';

type ContextValue = ReturnType<typeof useSongContext> &
  ReturnType<typeof useArrangerContext> &
  ReturnType<typeof useTransportContext>;

const Context = createContext<ContextValue | null>(null);

const PlayerProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const parent = useSongContext();
  const arranger = useArrangerContext(parent);
  const transport = useTransportContext(parent);

  const value = { ...parent, ...arranger, ...transport };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const usePlayerContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error('usePlayerContext needs the PlayerProvider around it.');
  }

  return context;
};

export { PlayerProvider, usePlayerContext };
