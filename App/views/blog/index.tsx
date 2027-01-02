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
import { MovingLoginTokensToEs384 } from './moving-login-tokens-to-es384';
import { ReactIconsAsCssVariables } from './react-icons-as-css-variables';
import { HtmlInCanvas } from './html-in-canvas';
import { SpatialCssOnVisionos } from './spatial-css-on-visionos';
import { WhyTheFirstRequestCameBackInEnglish } from './why-the-first-request-came-back-in-english';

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
    {MovingLoginTokensToEs384}
    {ReactIconsAsCssVariables}
    {HtmlInCanvas}
    {SpatialCssOnVisionos}
    {WhyTheFirstRequestCameBackInEnglish}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { PATH, Blog };
