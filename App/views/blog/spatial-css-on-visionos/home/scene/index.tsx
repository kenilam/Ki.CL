import React from 'react';

// Partials
import { Anchor } from './scenes/anchor';
import { Exploded } from './scenes/exploded';
import { Flat } from './scenes/flat';
import { Lighting } from './scenes/lighting';
import { Model } from './scenes/model';
import { Orbit } from './scenes/orbit';
import { Portal } from './scenes/portal';
import { Room } from './scenes/room';
import { Transition } from './scenes/transition';
import { Rig } from './rig';

const Scene: React.FunctionComponent = () => {
  return (
    <Rig>
      <Exploded />
      <Flat />
      <Model />
      <Portal />
      <Anchor />
      <Lighting />
      <Orbit />
      <Room />
      <Transition />
    </Rig>
  );
};

export { Scene };
