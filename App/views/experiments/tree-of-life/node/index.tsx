import React, { Suspense } from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Components
import { Spinner } from 'design/components';

// Views
import { Details } from './details';

// Constants
import { NODE_PATTERN } from '@/views/experiments/tree-of-life/constants';

const Contents = React.lazy(async () => {
  const { Contents } = await import('./contents');

  return { default: Contents };
});

// The tree around a taxon; its details open over it, so it stays mounted.
const Node = (
  <Route
    path={NODE_PATTERN}
    element={
      <Suspense fallback={<Spinner position='inline' />}>
        <Contents />
      </Suspense>
    }
  >
    {Details}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { Node };
