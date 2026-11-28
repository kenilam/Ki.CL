import React, { Suspense } from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Components
import { Spinner } from 'design/components';

// Views
import { Type } from './type';

// Catalog
import { GROUP, TYPES } from '@/views/experiments/music-visualiser/context';

// Constants
import { PARAMS, toPath } from '@/views/experiments/music-visualiser/constants';

const Contents = React.lazy(async () => {
  const { Contents } = await import('./contents');

  return { default: Contents };
});

// The station; its index goes to its first type.
const Group = (
  <Route
    path={`:${PARAMS.group}`}
    element={
      <Suspense fallback={<Spinner position='inline' />}>
        <Contents />
      </Suspense>
    }
  >
    <Route
      index
      element={
        <Navigate replace to={toPath({ group: GROUP, type: TYPES[0] })} />
      }
    />
    {Type}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { Group };
