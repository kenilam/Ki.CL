import React from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Views
import { Home } from './home';

// Constants
import { CONFIRM_PATH } from '@/views/me/password/constants';

const Confirm = (
  <Route path={CONFIRM_PATH}>
    {Home}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { Confirm };
