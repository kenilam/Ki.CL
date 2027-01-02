import React, {
  PropsWithChildren,
  createContext,
  useContext,
  useEffect,
} from 'react';

// Hooks
import { useInView } from 'design/hooks';

// Context
import { useHomeContext } from '@/views/experiments/home/context';

// Constants
import { EXPERIMENTS, type Experiment } from '@/views/routes';

type ContextValue = Pick<ReturnType<typeof useInView<HTMLLIElement>>, 'ref'> & {
  /** Whether the picture has come up into the window. The words arrive with it. */
  arrived: boolean;
  /** Whether the middle of the window is in it. */
  current: boolean;
  experiment: Experiment;
  /** Whether its index in the list, which runs newest first, is odd. */
  isOdd: boolean;
  number: number;
  picture: ReturnType<typeof useInView<HTMLAnchorElement>>['ref'];
  /** The side its words slide in from. */
  slide: 'slide-from-left' | 'slide-from-right';
};

type Props = PropsWithChildren<Pick<Experiment, 'plate'>>;

const Context = createContext<ContextValue | null>(null);

const WorkProvider: React.FunctionComponent<Props> = ({ children, plate }) => {
  const { mark } = useHomeContext();
  // The observed area is a line across the middle of the window, so one experiment at a time is in it.
  const { inView: current, ref } = useInView<HTMLLIElement>({
    rootMargin: '-50% 0px -50% 0px',
  });

  const { inView: arrived, ref: picture } = useInView<HTMLAnchorElement>({
    // Anything above the window counts too. Reset up there, it would stretch back into view and flicker.
    rootMargin: '10000% 0px 0px 0px',
  });

  const index = EXPERIMENTS.findIndex((experiment) => {
    return experiment.plate === plate;
  });

  const isOdd = (EXPERIMENTS.length - 1 - index) % 2 === 1;

  useEffect(() => {
    if (current) {
      mark({ isOdd, plate });
    }
  }, [current, isOdd, mark, plate]);

  if (index < 0) {
    return null;
  }

  return (
    <Context.Provider
      value={{
        arrived,
        current,
        experiment: EXPERIMENTS[index],
        isOdd,
        number: index + 1,
        picture,
        ref,
        slide: isOdd ? 'slide-from-right' : 'slide-from-left',
      }}
    >
      {children}
    </Context.Provider>
  );
};

const useWorkContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error('useWorkContext needs the WorkProvider around it.');
  }

  return context;
};

export { WorkProvider, useWorkContext };
