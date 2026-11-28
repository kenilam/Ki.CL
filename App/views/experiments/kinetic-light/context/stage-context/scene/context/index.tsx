import React, {
  createContext,
  useContext,
  useMemo,
  type PropsWithChildren,
} from 'react';

// Context
import { useKineticLightContext } from '@/views/experiments/kinetic-light/context';

// Stage
import {
  toPlayhead,
  widthOf,
} from '@/views/experiments/kinetic-light/context/stage-context/playhead';

type Stage = NonNullable<ReturnType<typeof useKineticLightContext>['stage']>;

type ContextValue = ReturnType<typeof useKineticLightContext> &
  Stage & { playhead: ReturnType<typeof toPlayhead> };

const Context = createContext<ContextValue | null>(null);

// Draws nothing until the stage has a sheet to draw.
const SceneProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const parent = useKineticLightContext();
  const { stage } = parent;

  const playhead = useMemo(() => {
    return stage
      ? toPlayhead(stage.sheet.heads, stage.timing, widthOf(stage.sheet))
      : null;
  }, [stage]);

  if (!stage || !playhead) {
    return null;
  }

  const value = { ...parent, ...stage, playhead };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useSceneContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error('useSceneContext needs the SceneProvider around it.');
  }

  return context;
};

export { SceneProvider, useSceneContext };
