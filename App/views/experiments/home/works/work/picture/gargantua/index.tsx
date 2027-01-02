import React from 'react';

// Context
import { useWorkContext } from '@/views/experiments/home/works/work/context';

// Partials
import { GargantuaPreview } from '@/views/previews';

/** It moves only while it is the one in the middle of the window, since it is too heavy to draw beside another. */
const Gargantua: React.FunctionComponent = () => {
  const { current } = useWorkContext();

  return <GargantuaPreview motion={current} />;
};

export { Gargantua };
