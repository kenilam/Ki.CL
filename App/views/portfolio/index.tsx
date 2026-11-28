import React, { Suspense } from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Components
import { Spinner } from 'design/components';

// Views
import { Moonshot } from './moonshot';

// Constants
import { PATH } from './constants';

const Contents = React.lazy(async () => {
  const { Contents } = await import('./contents');

  return { default: Contents };
});

const Portfolio = (
  <Route
    path={PATH}
    element={
      <Suspense fallback={<Spinner />}>
        <Contents />
      </Suspense>
    }
  >
    <Route index element={<Navigate replace to='..' />} />
    {Moonshot}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { PATH, Portfolio };
