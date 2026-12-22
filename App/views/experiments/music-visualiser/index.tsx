import React, { Suspense } from 'react';

// Routes
import { Route } from 'design/router';

// Components
import { Spinner } from 'design/components';

// Status
import { ErrorElement } from 'design/status';

// Partials
import { Back } from './back';
import { Title } from './title';

// Constants
import { PATH } from './constants';

// Loaded on first visit, not with Ki.CL: if its service is down, only this page fails.
const Contents = React.lazy(async () => {
  const { MusicVisualiser } = await import('music-visualiser/client');

  return { default: MusicVisualiser };
});

// The unit routes beneath this path itself, relative to wherever it is placed, and shows the back link its
// handle gives, the way React Router builds breadcrumbs.
const MusicVisualiser = (
  <Route
    path={`${PATH}/*`}
    handle={{
      back: ({ className }: React.ComponentProps<typeof Back>) => {
        return <Back className={className} />;
      },
    }}
    errorElement={<ErrorElement />}
    element={
      <Suspense fallback={<Spinner position='inline' />}>
        <Title />
        <Contents />
      </Suspense>
    }
  />
);

export { PATH, MusicVisualiser };
