// Routes
import { type LinkProps, useLocation } from 'design/router';

// Constants
import { PAGES } from './routes';

/** The blog as the reader left it: a post opened from the list keeps the list's search in its history state. */
const useBlogLink = (): LinkProps['to'] => {
  const { state } = useLocation();

  return { pathname: PAGES.blog, search: state?.search };
};

export { useBlogLink };
