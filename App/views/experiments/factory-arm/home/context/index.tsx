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
const FactoryArmProvider: React.FunctionComponent<PropsWithChildren> = ({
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

const useFactoryArmContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error(
      'useFactoryArmContext needs the factory arm route around it.'
    );
  }

  return context;
};

export { FactoryArmProvider, useFactoryArmContext };

// For the slices that read another slice.
export type { useAppliedContext } from './applied-context';
export type { useCellContext } from './cell-context';
export type { useDraftContext } from './draft-context';
export type { useLogContext } from './log-context';
export type { usePanelContext } from './panel-context';
export type { useRunContext } from './run-context';
