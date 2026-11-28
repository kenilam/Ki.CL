import React from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Views
import { Home } from './home';
import { Node } from './node';

// Constants
import { PATH } from './constants';

const TreeOfLife = (
  <Route path={PATH}>
    {Home}
    {Node}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { PATH, TreeOfLife };
