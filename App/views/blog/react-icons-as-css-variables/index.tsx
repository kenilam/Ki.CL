import React from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Views
import { Home } from './home';

// Constants
import { PATH } from './constants';

const ReactIconsAsCssVariables = (
  <Route path={PATH}>
    {Home}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { ReactIconsAsCssVariables, PATH };
