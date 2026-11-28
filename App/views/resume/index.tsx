import React from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Views
import { ResumeEntry } from './entry';
import { Home } from './home';

// Constants
import { PATH } from './constants';

const Resume = (
  <Route path={PATH}>
    {Home}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { PATH, Resume, ResumeEntry };
