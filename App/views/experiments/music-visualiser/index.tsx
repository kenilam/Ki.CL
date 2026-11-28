import React, { Suspense } from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Components
import { Spinner } from 'design/components';

// Views
import { Home } from './home';
import { Group } from './group';

// Constants
import { PATH } from './constants';

const Contents = React.lazy(async () => {
  const { Contents } = await import('./contents');

  return { default: Contents };
});

const MusicVisualiser = (
  <Route
    path={PATH}
    element={
      <Suspense fallback={<Spinner position='inline' />}>
        <Contents />
      </Suspense>
    }
  >
    {Home}
    {Group}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { PATH, MusicVisualiser };
