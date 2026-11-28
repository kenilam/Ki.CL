import React, { Suspense } from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Components
import { Spinner } from 'design/components';

// Views
import { Play } from './play';

// Constants
import { PARAMS } from '@/views/experiments/music-visualiser/constants';

const Contents = React.lazy(async () => {
  const { Contents } = await import('./contents');

  return { default: Contents };
});

// One track: its gate, and `/play` beneath it.
const Track = (
  <Route
    path={`:${PARAMS.id}`}
    element={
      <Suspense fallback={<Spinner position='inline' />}>
        <Contents />
      </Suspense>
    }
  >
    {Play}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { Track };
