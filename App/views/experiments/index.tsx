import React, { Suspense } from 'react';

// Routes
import { Navigate, Route } from 'design/router';

// Components
import { Spinner } from 'design/components';

// Views
import { Home } from './home';
import { ColorSwatches } from './color-swatches';
import { Daylight } from './daylight';
import { FactoryArm } from './factory-arm';
import { Gargantua } from './gargantua';
import { ImageAgent } from './image-agent';
import { KineticLight } from './kinetic-light';
import { MusicVisualiser } from './music-visualiser';
import { TreeOfLife } from './tree-of-life';

// Constants
import { PATH } from './constants';

const Contents = React.lazy(async () => {
  const { Contents } = await import('./contents');

  return { default: Contents };
});

const Experiments = (
  <Route
    path={PATH}
    element={
      <Suspense fallback={<Spinner />}>
        <Contents />
      </Suspense>
    }
  >
    {Home}
    {TreeOfLife}
    {MusicVisualiser}
    {ImageAgent}
    {FactoryArm}
    {Gargantua}
    {Daylight}
    {KineticLight}
    {ColorSwatches}
    <Route path='*' element={<Navigate replace to='..' />} />
  </Route>
);

export { PATH, Experiments };
