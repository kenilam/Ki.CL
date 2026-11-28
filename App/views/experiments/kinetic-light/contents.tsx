import React from 'react';

// Routes
import { Outlet } from 'design/router';

// Context
import { KineticLightProvider } from './context';

const Contents: React.FunctionComponent = () => {
  return (
    <KineticLightProvider>
      <Outlet />
    </KineticLightProvider>
  );
};

export { Contents };
