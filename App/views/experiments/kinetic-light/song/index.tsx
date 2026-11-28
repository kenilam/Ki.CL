import React, { Suspense } from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Components
import { Spinner } from 'design/components';

// Views
import { Home } from './home';

// Constants
import { PARAM } from '@/views/experiments/kinetic-light/constants';

const Contents = React.lazy(async () => {
  const { Contents } = await import('./contents');

  return { default: Contents };
});

const Song = (
  <Route
    path={`:${PARAM}`}
    element={
      <Suspense fallback={<Spinner position='inline' />}>
        <Contents />
      </Suspense>
    }
  >
    {Home}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { Song };
