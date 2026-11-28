import React from 'react';

// Context
import { WorkspaceProvider } from './context';

// Partials
import { Contents } from './contents';

const Workspace: React.FunctionComponent = () => {
  return (
    <WorkspaceProvider>
      <Contents />
    </WorkspaceProvider>
  );
};

export { Workspace };
