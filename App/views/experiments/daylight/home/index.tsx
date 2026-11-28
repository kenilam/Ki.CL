import React, { Suspense } from 'react';

// Routes
import { Route } from 'design/router';

// Components
import { Spinner } from 'design/components';

// Constants
import { PARAM } from '@/views/experiments/daylight/constants';

const Contents = React.lazy(async () => {
  const { Contents } = await import('./contents');

  return { default: Contents };
});

const Home = (
  <Route
    path={`:${PARAM}?`}
    element={
      <Suspense fallback={<Spinner />}>
        <Contents />
      </Suspense>
    }
  />
);

export { Home };
