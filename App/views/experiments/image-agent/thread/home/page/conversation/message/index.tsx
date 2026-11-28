import React from 'react';

// Partials
import { Bubble } from './bubble';
import { MessageProvider } from './context';

// Spec
import type { Message as MessageType } from '@/views/experiments/image-agent/thread/home/spec';

type Props = Pick<MessageType, 'id'>;

/** One turn. */
const Message: React.FunctionComponent<Props> = ({ id }) => {
  return (
    <MessageProvider id={id}>
      <Bubble />
    </MessageProvider>
  );
};

export { Message };
