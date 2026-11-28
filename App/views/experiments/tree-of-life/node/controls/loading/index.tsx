import React from 'react';

// Components
import { Spinner } from 'design/components';

// Context
import { useTreeOfLifeContext } from '@/views/experiments/tree-of-life/context';

const Loading: React.FunctionComponent = () => {
  const { loading } = useTreeOfLifeContext();

  return <Spinner in={loading} position='inline' size='small' />;
};

export { Loading };
