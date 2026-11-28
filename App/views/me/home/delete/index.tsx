import React from 'react';

// Partials
import { Dialog } from './dialog';
import { Open } from './open';
import { DeleteProvider } from './context';

const Delete: React.FunctionComponent = () => {
  return (
    <DeleteProvider>
      <Open />
      <Dialog />
    </DeleteProvider>
  );
};

export { Delete };
