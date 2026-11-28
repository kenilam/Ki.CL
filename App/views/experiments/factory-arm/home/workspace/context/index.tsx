import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Hooks
import { useAppliedContext } from './applied-context';
import { useCellContext } from './cell-context';
import { useDraftContext } from './draft-context';
import { useLogContext } from './log-context';
import { usePanelContext } from './panel-context';
import { usePendingContext } from './pending-context';
import { usePresetsContext } from './presets-context';
import { useRunContext } from './run-context';

type ContextValue = ReturnType<typeof useAppliedContext> &
  ReturnType<typeof useCellContext> &
  ReturnType<typeof useDraftContext> &
  ReturnType<typeof useLogContext> &
  ReturnType<typeof usePanelContext> &
  ReturnType<typeof usePendingContext> &
  ReturnType<typeof usePresetsContext> &
  ReturnType<typeof useRunContext>;

const Context = createContext<ContextValue | null>(null);

// What the cell is built from sits above the cell itself, so it outlives each run.
const WorkspaceProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const applied = useAppliedContext();
  const cell = useCellContext();
  const log = useLogContext();
  const panel = usePanelContext();
  const draft = useDraftContext(applied);
  const presets = usePresetsContext({ ...applied, ...log });
  const run = useRunContext({ ...applied, ...draft, ...log, ...panel });
  const pending = usePendingContext({ ...cell, ...run });

  const value = {
    ...applied,
    ...cell,
    ...draft,
    ...log,
    ...panel,
    ...pending,
    ...presets,
    ...run,
  };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useWorkspaceContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error(
      'useWorkspaceContext needs the WorkspaceProvider around it.'
    );
  }

  return context;
};

export { WorkspaceProvider, useWorkspaceContext };

export { BASE, GRIPPER, LINK, PLATE, SIDE } from './arm';
export { collides } from './body';
export type { Box } from './box';
export { conduct } from './conductor';
export { aim, frames, place } from './frames';
export {
  HOME,
  bearing,
  forward,
  solve,
  step,
  type Joints,
  type Point,
} from './kinematics';
export { BUFFER, CONVEYOR, DRAG, INCOMING, PALLET } from './layout';
export { CEILING, SHAPES, SHAPE_TYPE, STEP, type Shape } from './obstacles';
export { later } from './planners';
export { CONE, RANGE, SENSORS, type Sensor } from './sensors';
export type { Solid } from './solid';
export { stack } from './stack';
export { vision } from './vision';
export { world } from './world';

// For the slices that read another slice.
export type { useAppliedContext } from './applied-context';
export type { useCellContext } from './cell-context';
export type { useDraftContext } from './draft-context';
export type { useLogContext } from './log-context';
export type { usePanelContext } from './panel-context';
export type { useRunContext } from './run-context';
