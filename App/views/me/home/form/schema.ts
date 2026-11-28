import * as v from 'valibot';

// Hooks
import type { TFunction } from 'design/hooks';

const MAX_NAME = 100;

const name = (t: TFunction<'me'>) => {
  return v.pipe(
    v.string(),
    v.trim(),
    v.maxLength(MAX_NAME, t('error', { context: 'too_long', max: MAX_NAME }))
  );
};

/** The limit matches the API's `UpdateMe` validation. */
export const profileSchema = (t: TFunction<'me'>) => {
  return v.object({
    firstName: name(t),
    lastName: name(t),
  });
};

export type ProfileValues = v.InferOutput<ReturnType<typeof profileSchema>>;
