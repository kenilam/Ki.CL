// Routes
import { useParams } from 'design/router';

// Hooks
import { useResolvedVersion } from '@/views/resume/use-resolved-version';

// Constants
import { PARAM } from '@/views/resume/constants';

const useVersionContext = () => {
  const { [PARAM]: slug } = useParams();

  return useResolvedVersion(slug);
};

export { useVersionContext };
