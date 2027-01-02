import React from 'react';

// Context
import { useWorkContext } from '@/views/experiments/home/works/work/context';

// Partials
import { DaylightPreview } from '@/views/previews';

/** It turns only while it is the one in the middle of the window. */
const Daylight: React.FunctionComponent = () => {
  const { current } = useWorkContext();

  return <DaylightPreview motion={current} />;
};

export { Daylight };
