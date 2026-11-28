import React, { Suspense } from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Components
import { Spinner } from 'design/components';

// Views
import { Gate } from '@/views/me/context';
import { Home } from './home';
import { Password } from './password';

// Constants
import { PATH } from './constants';

const Contents = React.lazy(async () => {
  const { Contents } = await import('./contents');

  return { default: Contents };
});

const Me = (
  <Route
    path={PATH}
    element={
      <Suspense fallback={<Spinner />}>
        <Contents />
      </Suspense>
    }
  >
    <Route element={<Gate />}>{Home}</Route>
    {Password}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { PATH, Me };
