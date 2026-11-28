import React from 'react';

// Partials
import { Title } from './title';
import { Workspace } from './workspace';

// Kept in the lazy chunk so three.js ships only with this route.
const Contents: React.FunctionComponent = () => {
  return (
    <>
      <Title />
      <Workspace />
    </>
  );
};

export { Contents };
