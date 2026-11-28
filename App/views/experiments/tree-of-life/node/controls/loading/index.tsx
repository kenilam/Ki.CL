import React from 'react';

// Components
import { Spinner } from 'design/components';

// Context
import { useNodeContext } from '@/views/experiments/tree-of-life/node/context';

const Loading: React.FunctionComponent = () => {
  const { loading } = useNodeContext();

  return <Spinner in={loading} position='inline' size='small' />;
};

export { Loading };
