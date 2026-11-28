import React, { PropsWithChildren, useContext } from 'react';

// Routes
import { useParams } from 'design/router';

// Status
import { Status404 } from 'design/status';

// Content
import type { Resolved } from '@/views/resume/content';

// Hooks
import { useResolvedVersion } from '@/views/resume/use-resolved-version';

// Constants
import { PARAM } from '@/views/resume/constants';

/** The version on the page. Every section reads its own part from here. */
const VersionContext = React.createContext<Resolved | null>(null);

const Provider: React.FunctionComponent<PropsWithChildren> = ({ children }) => {
  const { [PARAM]: slug } = useParams();
  const version = useResolvedVersion(slug);

  if (!version) {
    return <Status404 />;
  }

  return (
    <VersionContext.Provider value={version}>
      {children}
    </VersionContext.Provider>
  );
};

const useVersion = () => {
  const version = useContext(VersionContext);

  if (!version) {
    throw new Error('useVersion needs a VersionContext around it.');
  }

  return version;
};

export { Provider, useVersion };
