import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Hooks
import { useChoiceContext } from './choice-context';
import { useSpotContext, type Spot } from './spot-context';
import { useStageContext } from './stage-context';

type Props = PropsWithChildren<{
  name: string;
  rules: readonly string[];
  start?: Spot;
  tries?: string;
}>;

type ContextValue = Pick<Props, 'name' | 'rules' | 'tries'> &
  ReturnType<typeof useChoiceContext> &
  ReturnType<typeof useSpotContext> &
  ReturnType<typeof useStageContext>;

const Context = createContext<ContextValue | null>(null);

const DemoProvider: React.FunctionComponent<Props> = ({
  children,
  start,
  ...props
}) => {
  const choice = useChoiceContext();
  const spot = useSpotContext(start);
  const stage = useStageContext();

  const value = { ...props, ...choice, ...spot, ...stage };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useDemoContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error('useDemoContext needs the DemoProvider around it.');
  }

  return context;
};

export { DemoProvider, useDemoContext };
export { ANIMALS } from './constants';

export { Anchor } from './anchor';
export { Caption } from './caption';
export { Dropdown } from './dropdown';
export { Figure } from './figure';
export { Hint } from './hint';
export { Stage } from './stage';
