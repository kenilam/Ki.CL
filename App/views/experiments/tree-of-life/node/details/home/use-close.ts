// Routes
import { useNavigate } from 'design/router';

// Context
import { useTreeOfLifeContext } from '@/views/experiments/tree-of-life/context';

// Constants
import { toPath } from '@/views/experiments/tree-of-life/constants';

/** Closing replaces this entry with the taxon, so Back doesn't reopen it. */
const useClose = () => {
  const navigate = useNavigate();
  const { focus } = useTreeOfLifeContext();

  return () => {
    navigate(toPath(focus), { replace: true, viewTransition: true });
  };
};

export { useClose };
