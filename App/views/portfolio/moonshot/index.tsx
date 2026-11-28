import React, { Suspense } from 'react';

// Routes
import { Route } from 'design/router';

// Components
import { Spinner } from 'design/components';

// Views
import { Gate } from './gate';

// Constants
import { PATH } from './constants';

// Loaded on first visit, not with Ki.CL: if the moonshot remote is down, only this page fails.
const Contents = React.lazy(async () => {
  const { Contents } = await import('./contents');

  return { default: Contents };
});

// The moonshot exercise, from its remote, behind the portfolio sign-in. The remote routes beneath it itself,
// and a splat doesn't match the bare path, so the index is listed too.
const Moonshot = (
  <Route path={PATH} element={<Gate />}>
    <Route
      index
      element={
        <Suspense fallback={<Spinner />}>
          <Contents />
        </Suspense>
      }
    />
    <Route
      path='*'
      element={
        <Suspense fallback={<Spinner />}>
          <Contents />
        </Suspense>
      }
    />
  </Route>
);

export { PATH, Moonshot };
