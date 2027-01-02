import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

import { useReady } from '@/views/use-ready';

type ContextValue = ReturnType<typeof useReady>;

const Context = createContext<ContextValue | null>(null);

const HeroProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const value = useReady();

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useHeroContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error('useHeroContext needs the HeroProvider around it.');
  }

  return context;
};

export { HeroProvider, useHeroContext };

export { Byline } from './byline';
export { Mark } from './mark';
export { Tagline } from './tagline';
export { Title } from './title';
export { Works } from './works';
