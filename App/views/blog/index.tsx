import React from 'react';

// Routes
import { Route } from 'design/router';

// Views
import { Home } from './home';
import { SpatialCss } from './spatial-css-on-visionos';

// Constants
import { PATH } from './constants';

const Blog = (
  <Route path={PATH}>
    {Home}
    {SpatialCss}
  </Route>
);

export { PATH, Blog };
