import React from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Views
import { Home } from './home';
import { PlanProgress } from './plan-progress';

// Constants
import { PATH } from './constants';

const Mcp = (
  <Route path={PATH}>
    {Home}
    {PlanProgress}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { PATH, Mcp };
