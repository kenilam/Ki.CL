import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Hooks
import { useAccountContext } from './account-context';
import { usePasswordChangeContext } from './password-change-context';

type ContextValue = ReturnType<typeof useAccountContext> &
  ReturnType<typeof usePasswordChangeContext>;

const Context = createContext<ContextValue | null>(null);

/** At the root, so the wait for the emailed link carries on after the page is left. */
const ViewsProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const account = useAccountContext();
  const passwordChange = usePasswordChangeContext();

  const value = { ...account, ...passwordChange };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useViewsContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error('useViewsContext needs the ViewsProvider around it.');
  }

  return context;
};

export { ViewsProvider, useViewsContext };

export { Cubes } from './cubes';
export { DocumentTitle } from './document-title';
export { ErrorPage } from './error-page';
export { Footer } from './footer';
export { Language } from './language';
export { Effects, Pause, Studio, Voxels, useInk } from './mark';
export { Menu } from './menu';
export { NotFound } from './not-found';
export { Passage } from './passage';
export { Reveal } from './reveal';
export { Section } from './section';
export { SignOut } from './sign-out';
export { Stage } from './stage';
export { Top } from './top';
export { MarkProvider, type Glyph } from './mark/context';
export { StageProvider, useStageContext } from './stage/context';
