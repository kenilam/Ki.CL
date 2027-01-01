import React, { PropsWithChildren, createContext, useContext } from 'react';

// Hooks
import { useCurrent } from './use-current';

// Constants
import { EXPERIMENTS, type Experiment } from '@/views/routes';
import { SCREENS } from '@/views/experiments/home/stage/screens';

type ContextValue = {
  /** Whether any of its panel shows. */
  current: boolean;
  experiment: Experiment;
  /** Position in the stage, from the top. Sets the scroll ranges. */
  index: number;
  number: number;
};

type Props = PropsWithChildren<
  Pick<(typeof SCREENS)[number]['experiment'], 'plate'>
>;

const Context = createContext<ContextValue>({
  current: false,
  experiment: EXPERIMENTS[0],
  index: 0,
  number: 0,
});

const ScreenProvider: React.FunctionComponent<Props> = ({
  children,
  plate,
}) => {
  const index = SCREENS.findIndex((screen) => {
    return screen.experiment.plate === plate;
  });

  const current = useCurrent(index);

  if (index < 0) {
    return null;
  }

  const { experiment, number } = SCREENS[index];

  return (
    <Context.Provider value={{ current, experiment, index, number }}>
      {children}
    </Context.Provider>
  );
};

const useScreenContext = () => {
  return useContext(Context);
};

export { ScreenProvider, useScreenContext };
