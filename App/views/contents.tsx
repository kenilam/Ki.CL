import React from 'react';

// Session
import { Session, SessionProvider } from '@/session';

// Context
import { ViewsProvider } from './context';

// Partials
import { ResumeEntry } from './resume';
import { Shell } from './shell';

const Contents: React.FunctionComponent = () => {
  return (
    <SessionProvider>
      <Session>
        <ViewsProvider>
          <Shell />
          {/* Any page's button opens it, so it sits beside the shell, not in a page. */}
          <ResumeEntry />
        </ViewsProvider>
      </Session>
    </SessionProvider>
  );
};

export { Contents };
