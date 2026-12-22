import React from 'react';

// Components
import { Badge, BadgeLabel } from 'design/components';

// Context
import { useWritesContext } from '@/views/blog/ai-optimization/home/article/writes/demo/context';

const Status: React.FunctionComponent = () => {
  const { answers, view } = useWritesContext();

  if (!answers) {
    return null;
  }

  const { address, status } = answers[view];

  return (
    <output>
      <Badge dir='ltr' level={status === 200 ? 'confirm' : 'warning'}>
        <BadgeLabel>GET {address}</BadgeLabel>
        {status}
      </Badge>
    </output>
  );
};

export { Status };
