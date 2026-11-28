import React from 'react';

// Routes
import { Outlet } from 'design/router';

const Contents: React.FunctionComponent = () => {
  return <Outlet />;
};

export { Contents };
