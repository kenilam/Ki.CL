import React from 'react';

// Routes
import { Routes } from 'design/router';

// Partials
import { Title } from './title';

const [{ Compose }, { Introduction }, { Review }] = await Promise.all([
  import('moonshot/compose'),
  import('moonshot/introduction'),
  import('moonshot/review'),
]);

/** The remote's routes, relative to `/portfolio/moonshot`. */
const Contents: React.FunctionComponent = () => {
  return (
    <>
      <Title />
      <Routes>
        {Introduction}
        {Compose}
        {Review}
      </Routes>
    </>
  );
};

export { Contents };
