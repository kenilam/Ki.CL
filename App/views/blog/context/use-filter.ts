import * as v from 'valibot';

// Routes
import { useSearchParams } from 'design/router';

// Schema
import { filterSchema } from './schema';

/** What the list is narrowed to, kept in the address so that Back and a shared link bring it back. */
const useFilter = () => {
  const [params] = useSearchParams();
  const { q, tags } = v.parse(filterSchema, {
    q: params.get('q') ?? undefined,
    tags: params.getAll('tag'),
  });

  return { filtered: Boolean(q.trim() || tags.length), q, tags };
};

export { useFilter };
