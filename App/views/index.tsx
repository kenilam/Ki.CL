import React from 'react';

// Routes
import { Router, Route } from 'design/router';

// Status
import { ErrorElement } from 'design/status';

// Views
import { About } from './about';
import { Blog } from './blog';
import { Experiments } from './experiments';
import { Home } from './home';
import { Me } from './me';
import { Portfolio } from './portfolio';
import { Resume } from './resume';
import { Workshop } from './workshop';

// Partials
import { NotFound } from './context';
import { Element } from './element';

const Views: React.FunctionComponent = () => {
  return (
    <Router>
      <Route path='/' errorElement={<ErrorElement />} element={<Element />}>
        {Home}
        {About}
        {Blog}
        {Experiments}
        {Me}
        {Portfolio}
        {Resume}
        {Workshop}
        <Route path='*' element={<NotFound />} />
      </Route>
    </Router>
  );
};

export { Views };
