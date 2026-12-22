import React, { Suspense } from 'react';

// Routes
import { Route } from 'design/router';

// Components
import { Spinner } from 'design/components';

// Partials
import { Title } from './title';

// Constants
import { PATH } from './constants';

const Contents = React.lazy(async () => {
  const { Docs } = await import('design/docs');

  return { default: Docs };
});

// The docs route themselves, relative to wherever they are mounted.
const DesignSystem = (
  <Route
    path={`${PATH}/*`}
    element={
      <Suspense fallback={<Spinner />}>
        <Title />
        <Contents />
      </Suspense>
    }
  />
);

export { PATH, DesignSystem };
