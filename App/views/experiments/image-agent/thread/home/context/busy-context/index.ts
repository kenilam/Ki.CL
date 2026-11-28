// API
import { Kicl_ImageAgentAllowanceDocument, useQuery } from 'api/client';

// Context
import type { useThreadContext } from '@/views/experiments/image-agent/thread/home/context';

// Hooks
import { useCooldown } from './use-cooldown';

/** A turn is running, or the API would still turn a message away as too soon. */
const useBusyContext = ({
  thread,
}: Pick<ReturnType<typeof useThreadContext>, 'thread'>) => {
  const { data } = useQuery(Kicl_ImageAgentAllowanceDocument);
  const cooling = useCooldown(data?.imageAgentAllowance.nextAllowedAt);

  return { busy: (Boolean(thread) && thread?.status !== 'IDLE') || cooling };
};

export { useBusyContext };
