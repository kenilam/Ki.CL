import React from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Views
import { Home } from './home';

// Constants
import { PATH } from '@/views/experiments/tree-of-life/node/details-path';

const Details = (
  <Route path={PATH}>
    {Home}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { Details };
