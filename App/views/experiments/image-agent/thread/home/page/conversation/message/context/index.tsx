import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Context
import { useThreadHomeContext } from '@/views/experiments/image-agent/thread/home/context';

// Spec
import type { Message } from '@/views/experiments/image-agent/thread/home/spec';

type ContextValue = ReturnType<typeof useThreadHomeContext> & {
  message: Message;
};

/** One turn, for the parts of its bubble. */
const Context = createContext<ContextValue | null>(null);

const MessageProvider: React.FunctionComponent<
  PropsWithChildren<Pick<Message, 'id'>>
> = ({ children, id }) => {
  const parent = useThreadHomeContext();
  const message = parent.thread?.messages.find((each) => {
    return each.id === id;
  });

  if (!message) {
    return null;
  }

  const value = { ...parent, message };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useMessageContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error('useMessageContext needs the MessageProvider around it.');
  }

  return context;
};

export { MessageProvider, useMessageContext };
