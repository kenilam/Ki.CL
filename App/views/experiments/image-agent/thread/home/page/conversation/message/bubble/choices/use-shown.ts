// Context
import { useMessageContext } from '@/views/experiments/image-agent/thread/home/page/conversation/message/context';

/** Only on the last message, while the agent is idle. */
const useShown = (): boolean => {
  const { choosing, message, thread } = useMessageContext();
  const last = thread?.messages.at(-1)?.id === message.id;

  return choosing && last && message.choices.length > 0;
};

export { useShown };
