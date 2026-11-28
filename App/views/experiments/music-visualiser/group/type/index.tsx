import React, { Suspense } from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Components
import { Spinner } from 'design/components';

// Views
import { AnyTrack } from './any-track';
import { Track } from './track';

// Constants
import { PARAMS } from '@/views/experiments/music-visualiser/constants';

const Contents = React.lazy(async () => {
  const { Contents } = await import('./contents');

  return { default: Contents };
});

// A category of the station; its index goes to one of its tracks.
const Type = (
  <Route
    path={`:${PARAMS.type}`}
    element={
      <Suspense fallback={<Spinner position='inline' />}>
        <Contents />
      </Suspense>
    }
  >
    <Route index element={<AnyTrack />} />
    {Track}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { Type };
