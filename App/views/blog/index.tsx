import React from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Views
import { AiOptimization } from './ai-optimization';
import { CssAnchorPositioning } from './css-anchor-positioning';
import { Home } from './home';
import { SpatialCssOnVisionos } from './spatial-css-on-visionos';

// Constants
import { PATH } from './constants';

const Blog = (
  <Route path={PATH}>
    {Home}
    {AiOptimization}
    {CssAnchorPositioning}
    {SpatialCssOnVisionos}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { PATH, Blog };
