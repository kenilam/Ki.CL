import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Hooks
import { useShotContext } from './shot-context';

type ContextValue = ReturnType<typeof useShotContext>;

const Context = createContext<ContextValue | null>(null);

const SpatialCssOnVisionosHomeProvider: React.FunctionComponent<
  PropsWithChildren
> = ({ children }) => {
  const shot = useShotContext();

  const value = { ...shot };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useSpatialCssOnVisionosHomeContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error(
      'useSpatialCssOnVisionosHomeContext needs the SpatialCssOnVisionosHomeProvider around it.'
    );
  }

  return context;
};

export { SpatialCssOnVisionosHomeProvider, useSpatialCssOnVisionosHomeContext };

export { TERMS, type Section } from './constants';
export { LOOKS, ORDER, type Look, type Shot } from './shots';
export { Slot } from './slot';
