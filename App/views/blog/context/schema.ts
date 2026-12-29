import * as v from 'valibot';

// Constants
import { TAGS } from '@/views/blog/constants';

/** The search in the address, which anyone can edit: a tag that isn't in `TAGS` is left out. */
const filterSchema = v.object({
  q: v.optional(v.string(), ''),
  tags: v.pipe(
    v.array(v.string()),
    v.transform((named) => {
      return TAGS.filter((tag) => {
        return named.includes(tag);
      });
    })
  ),
});

export { filterSchema };
