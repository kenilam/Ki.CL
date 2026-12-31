import React from 'react';

// Views
import { Stage } from '@/views/blog/context';
import * as scenes from '@/views/blog/scenes';

const Contents: React.FunctionComponent = () => {
  return (
    <Stage front>
      <scenes.AiOptimization />
      <scenes.AiTranslation />
      <scenes.Analytics />
      <scenes.AnchorPositioning />
      <scenes.IconVariables />
      <scenes.SearchForm />
      <scenes.SpatialCss />
    </Stage>
  );
};

export { Contents };
