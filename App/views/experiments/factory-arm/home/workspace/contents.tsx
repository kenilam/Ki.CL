import React from 'react';

// Partials
import { Back } from './back';
import { Open } from './open';
import { Panel } from './panel';
import { Stage } from './stage';

/**
 * The stage, and the setup panel over its right side. Only the stage and
 * its cell are built again from the applied setup each time the operator
 * proceeds; the panel stays as it is. On small screens the panel folds away
 * behind the settings button.
 */
const Contents: React.FunctionComponent = () => {
  return (
    <>
      <Stage />
      <Back />
      <Open />
      <Panel />
    </>
  );
};

export { Contents };
