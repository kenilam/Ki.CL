import { useCallback, useMemo } from 'react';

import {
  Kicl_IdentityMeDocument,
  Kicl_IdentitySignInDocument,
  useMutation,
  type SignInInput,
} from 'api/client';

// Components
import { valibotResolver, useForm } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Schema
import { signInSchema, type SignInValues } from './schema';

const useSignIn = () => {
  const { t } = useTranslation('portfolio');
  const schema = useMemo(() => {
    return signInSchema(t);
  }, [t]);

  const form = useForm<SignInValues>({
    defaultValues: { email: '', password: '' },
    resolver: valibotResolver(schema),
  });

  const [signIn] = useMutation(Kicl_IdentitySignInDocument, {
    refetchQueries: [Kicl_IdentityMeDocument],
  });

  const onSubmit = useCallback(
    async (values: SignInValues) => {
      try {
        await signIn({
          variables: {
            signIn: {
              email: values.email as SignInInput['email'],
              password: values.password,
            },
          },
        });
      } catch (error) {
        form.setError('root', {
          message: error instanceof Error ? error.message : undefined,
        });
      }
    },
    [form, signIn]
  );

  return { form, onSubmit };
};

export { useSignIn };
