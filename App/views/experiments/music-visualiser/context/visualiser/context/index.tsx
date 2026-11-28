import React, {
  PropsWithChildren,
  createContext,
  useContext,
  useMemo,
} from 'react';

// Constants
import { CLASS_NAME } from '@/views/experiments/music-visualiser/context/visualiser/constants';

type ContextValue = {
  analyser: AnalyserNode | null;
  /** Told the canvas, for whoever records it. */
  onCanvas?(canvas: HTMLCanvasElement | null): void;
  playing: boolean;
  /** Changes when the track does. */
  track: string | null;
};

const IDLE: ContextValue = {
  analyser: null,
  playing: false,
  track: CLASS_NAME,
};

/** What the picture answers to. With no provider it draws its idle scene. */
const Context = createContext<ContextValue>(IDLE);

const VisualiserProvider: React.FunctionComponent<
  PropsWithChildren<ContextValue>
> = ({ analyser, children, onCanvas, playing, track }) => {
  const value = useMemo(() => {
    return { analyser, onCanvas, playing, track };
  }, [analyser, onCanvas, playing, track]);

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useVisualiserContext = () => {
  return useContext(Context);
};

export { VisualiserProvider, useVisualiserContext };
