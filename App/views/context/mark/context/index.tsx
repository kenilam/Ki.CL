import React, { createContext, PropsWithChildren, useContext } from 'react';

type Glyph = readonly string[];

type ContextValue = {
  light: { ambient: number; environment: number; key: number };
  occlusion: { halfRes: boolean; quality: 'high' | 'medium'; samples: number };
  ink: 'backgroundColor' | 'color';
  pick: (time: number) => Glyph;
  sway: () => number;
};

const Context = createContext<ContextValue | null>(null);

const MarkProvider: React.FunctionComponent<
  PropsWithChildren<ContextValue>
> = ({ children, ink, light, occlusion, pick, sway }) => {
  return (
    <Context.Provider value={{ ink, light, occlusion, pick, sway }}>
      {children}
    </Context.Provider>
  );
};

const useMarkContext = () => {
  const mark = useContext(Context);

  if (!mark) {
    throw new Error('useMarkContext needs the MarkProvider around it.');
  }

  return mark;
};

export { MarkProvider, useMarkContext, type Glyph };
