import React from 'react';

// Routes
import { Outlet } from 'design/router';

/** Renders the routes beneath. Each one sets its own width. */
const Contents: React.FunctionComponent = () => {
  return <Outlet />;
};

export { Contents };
