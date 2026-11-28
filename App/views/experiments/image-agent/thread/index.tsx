import React from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Views
import { Home } from './home';

// Constants
import { THREAD_PATTERN } from '@/views/experiments/image-agent/constants';

const Thread = (
  <Route path={THREAD_PATTERN}>
    {Home}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { Thread };
