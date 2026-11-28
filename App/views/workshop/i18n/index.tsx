import React from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Views
import { Home } from './home';

// Constants
import { PATH } from './constants';

const I18n = (
  <Route path={PATH}>
    {Home}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { PATH, I18n };
