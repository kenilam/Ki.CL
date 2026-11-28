import React, { Suspense } from 'react';

// Routes
import { Route } from 'design/router';

const Contents = React.lazy(async () => {
  const { Contents } = await import('./contents');

  return { default: Contents };
});

// Nothing while it loads: the dialog opens over the tree, which stays in view.
const Home = (
  <Route
    index
    element={
      <Suspense fallback={null}>
        <Contents />
      </Suspense>
    }
  />
);

export { Home };
