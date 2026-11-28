import React, { Suspense } from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Components
import { Spinner } from 'design/components';

// Views
import { Home } from './home';
import { Thread } from './thread';

// Constants
import { PATH } from './constants';

const Contents = React.lazy(async () => {
  const { Contents } = await import('./contents');

  return { default: Contents };
});

const ImageAgent = (
  <Route
    path={PATH}
    element={
      <Suspense fallback={<Spinner position='inline' />}>
        <Contents />
      </Suspense>
    }
  >
    {Home}
    {Thread}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { PATH, ImageAgent };
