import React, { Suspense } from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Components
import { Spinner } from 'design/components';

// Context
import { TreeOfLifeProvider } from '@/views/experiments/tree-of-life/context';

// Views
import { Home } from './home';
import { Node } from './node';

// Constants
import { PATH } from './constants';

const Contents = React.lazy(async () => {
  const { Contents } = await import('./contents');

  return { default: Contents };
});

const TreeOfLife = (
  <Route
    path={PATH}
    element={
      <Suspense fallback={<Spinner position='inline' />}>
        <TreeOfLifeProvider>
          <Contents />
        </TreeOfLifeProvider>
      </Suspense>
    }
  >
    {Home}
    {Node}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { PATH, TreeOfLife };
