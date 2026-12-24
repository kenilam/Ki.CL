import React from 'react';

// Context
import { useChangesContext } from '@/views/blog/ai-translation/home/article/changed/changes/context';

// Partials
import { Row } from './row';

// Constants
import { CHANGES } from '@/views/blog/ai-translation/home/article/changed/changes/constants';

const Rows: React.FunctionComponent = () => {
  const { tag } = useChangesContext();

  return (
    <tbody>
      {CHANGES[tag].map((change) => {
        return <Row change={change} key={change.context} />;
      })}
    </tbody>
  );
};

export { Rows };
