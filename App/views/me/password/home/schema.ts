import * as v from 'valibot';

// Hooks
import type { TFunction } from 'design/hooks';

const MIN_PASSWORD = 8;
const MAX_PASSWORD = 128;

/** The limits match the API's `PasswordChange` validation, which checks all of this again. */
export const passwordSchema = (t: TFunction<'me'>) => {
  return v.pipe(
    v.object({
      currentPassword: v.pipe(
        v.string(),
        v.minLength(1, t('error', { context: 'current_password' }))
      ),
      password: v.pipe(
        v.string(),
        v.minLength(
          MIN_PASSWORD,
          t('error', { context: 'too_short', min: MIN_PASSWORD })
        ),
        v.maxLength(
          MAX_PASSWORD,
          t('error', { context: 'too_long', max: MAX_PASSWORD })
        )
      ),
    }),
    v.forward(
      v.partialCheck(
        [['currentPassword'], ['password']],
        ({ currentPassword, password }) => {
          return currentPassword !== password;
        },
        t('error', { context: 'same_password' })
      ),
      ['password']
    )
  );
};

export type PasswordValues = v.InferOutput<ReturnType<typeof passwordSchema>>;
