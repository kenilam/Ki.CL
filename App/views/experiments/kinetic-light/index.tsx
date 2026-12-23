import React, { Suspense } from 'react';

// Routes
import { Route } from 'design/router';

// Components
import { Spinner } from 'design/components';

// Context
import { ErrorPage } from '@/views/context';

// Partials
import { Back } from './back';
import { Title } from './title';

// Constants
import { PATH } from './constants';

// Loaded on first visit, not with Ki.CL: if its service is down, only this page fails.
const Contents = React.lazy(async () => {
  const { KineticLight } = await import('kinetic-light/client');

  return { default: KineticLight };
});

// The unit routes beneath this path itself, relative to wherever it is placed, and shows the back link its
// handle gives, the way React Router builds breadcrumbs.
const KineticLight = (
  <Route
    path={`${PATH}/*`}
    handle={{
      back: ({ className }: React.ComponentProps<typeof Back>) => {
        return <Back className={className} />;
      },
    }}
    errorElement={<ErrorPage />}
    element={
      <Suspense fallback={<Spinner position='inline' />}>
        <Title />
        <Contents />
      </Suspense>
    }
  />
);

export { PATH, KineticLight };
