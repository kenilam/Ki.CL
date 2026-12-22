import React from 'react';

// Components
import { Badge, BadgeLabel } from 'design/components';

// Constants
import {
  REQUEST,
  STATUS,
} from '@/views/blog/ai-optimization/home/article/got/demo/constants';

const Status: React.FunctionComponent = () => {
  return (
    <Badge dir='ltr' level='confirm'>
      <BadgeLabel>{REQUEST}</BadgeLabel>
      {STATUS}
    </Badge>
  );
};

export { Status };
