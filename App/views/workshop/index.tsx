import React from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Views
import { Architecture } from './architecture';
import { DesignSystem } from './design-system';
import { Home } from './home';
import { I18n } from './i18n';
import { Mcp } from './mcp';

// Constants
import { PATH } from './constants';

// No layout of its own: the docs remote lays out its pages itself.
const Workshop = (
  <Route path={PATH}>
    {Home}
    {DesignSystem}
    {I18n}
    {Architecture}
    {Mcp}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { PATH, Workshop };
