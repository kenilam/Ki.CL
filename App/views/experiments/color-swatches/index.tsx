import React, { Suspense } from 'react';

// Routes
import { Route } from 'design/router';

// Components
import { Spinner } from 'design/components';

// Status
import { ErrorElement } from 'design/status';

// Constants
import { PATH } from './constants';

// Loaded on first visit, not with Ki.CL: if its service is down, only this page fails.
const Contents = React.lazy(async () => {
  const { ColorSwatches } = await import('color-swatches/client');

  return { default: ColorSwatches };
});

// The unit routes beneath this path itself, relative to wherever it is placed.
const ColorSwatches = (
  <Route
    path={`${PATH}/*`}
    errorElement={<ErrorElement />}
    element={
      <Suspense fallback={<Spinner position='inline' />}>
        <Contents />
      </Suspense>
    }
  />
);

export { PATH, ColorSwatches };
