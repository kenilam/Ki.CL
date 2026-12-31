import React from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Views
import { AiOptimization } from './ai-optimization';
import { AiTranslation } from './ai-translation';
import { AnalyticsInBigquery } from './analytics-in-bigquery';
import { CssAnchorPositioning } from './css-anchor-positioning';
import { Home } from './home';
import { ReactIconsAsCssVariables } from './react-icons-as-css-variables';
import { SpatialCssOnVisionos } from './spatial-css-on-visionos';

// Constants
import { PATH } from './constants';

const Blog = (
  <Route path={PATH}>
    {Home}
    {AiOptimization}
    {AiTranslation}
    {AnalyticsInBigquery}
    {CssAnchorPositioning}
    {ReactIconsAsCssVariables}
    {SpatialCssOnVisionos}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { PATH, Blog };
