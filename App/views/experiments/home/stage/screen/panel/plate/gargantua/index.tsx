import React from 'react';

// Context
import { useScreenContext } from '@/views/experiments/home/stage/screen/context';

// Partials
import { GargantuaPreview } from '@/views/previews';

/** It moves only while its panel shows, since it's too heavy to draw behind the others. */
const Gargantua: React.FunctionComponent = () => {
  const { current } = useScreenContext();

  return <GargantuaPreview motion={current} />;
};

export { Gargantua };
