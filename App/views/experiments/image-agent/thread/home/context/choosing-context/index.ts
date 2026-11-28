// API
import { Kicl_ImageAgentAllowanceDocument, useQuery } from 'api/client';

// Context
import type {
  useBusyContext,
  useSenderContext,
} from '@/views/experiments/image-agent/thread/home/context';

/** Choices on the last question can be picked right now. */
const useChoosingContext = ({
  busy,
  loading,
}: Pick<ReturnType<typeof useBusyContext>, 'busy'> &
  Pick<ReturnType<typeof useSenderContext>, 'loading'>) => {
  const { data } = useQuery(Kicl_ImageAgentAllowanceDocument);
  const spent = data?.imageAgentAllowance.remaining === 0;

  return { choosing: !busy && !spent && !loading };
};

export { useChoosingContext };
