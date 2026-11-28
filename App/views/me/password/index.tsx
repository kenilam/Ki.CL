import React from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Views
import { Gate } from '@/views/me/context';
import { Confirm } from './confirm';
import { Home } from './home';

// Constants
import { PATH } from './constants';

const Password = (
  <Route path={PATH}>
    <Route element={<Gate />}>{Home}</Route>
    {/* Outside the gate: the emailed link is often opened on another device. */}
    {Confirm}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { PATH, Password };
