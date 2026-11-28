import React from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Views
import { Home } from './home';
import { SpatialCssOnVisionos } from './spatial-css-on-visionos';

// Constants
import { PATH } from './constants';

const Blog = (
  <Route path={PATH}>
    {Home}
    {SpatialCssOnVisionos}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { PATH, Blog };
