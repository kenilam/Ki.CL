import React from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Views
import { AiOptimization } from './ai-optimization';
import { AiTranslation } from './ai-translation';
import { AnalyticsInBigquery } from './analytics-in-bigquery';
import { CssAnchorPositioning } from './css-anchor-positioning';
import { GradientTextOverACanvas } from './gradient-text-over-a-canvas';
import { Home } from './home';
import { LetTheBrowserRunYourSearchForm } from './let-the-browser-run-your-search-form';
import { ReactIconsAsCssVariables } from './react-icons-as-css-variables';
import { RealWordsInAWebglCanvas } from './real-words-in-a-webgl-canvas';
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
    {GradientTextOverACanvas}
    {LetTheBrowserRunYourSearchForm}
    {ReactIconsAsCssVariables}
    {RealWordsInAWebglCanvas}
    {SpatialCssOnVisionos}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { PATH, Blog };
