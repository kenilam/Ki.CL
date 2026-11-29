import { useMemo } from 'react';

import {
  Kicl_IdentityMeDocument,
  Kicl_IdentityUpdateMeDocument,
  useMutation,
} from 'api/client';

// Components
import { valibotResolver, useForm } from 'design/components';

// Views
import { useViewsContext } from '@/views/context';

// Hooks
import { useTranslation } from 'design/hooks';

// Schema
import { profileSchema, type ProfileValues } from './schema';

const useProfile = () => {
  const { t } = useTranslation('me');
  const { me } = useViewsContext();
  const schema = useMemo(() => {
    return profileSchema(t);
  }, [t]);

  const form = useForm<ProfileValues>({
    defaultValues: {
      firstName: me?.firstName ?? '',
      lastName: me?.lastName ?? '',
    },
    resolver: valibotResolver(schema),
  });

  const [updateMe] = useMutation(Kicl_IdentityUpdateMeDocument);

  const onSubmit = async (names: ProfileValues) => {
    try {
      await updateMe({
        // The header reads the same `identityMe`, so it follows.
        awaitRefetchQueries: true,
        refetchQueries: [Kicl_IdentityMeDocument],
        variables: { updateMe: names },
      });

      form.reset(names, { keepIsSubmitSuccessful: true });
    } catch (error) {
      form.setError('root', {
        message: error instanceof Error ? error.message : undefined,
      });
    }
  };

  return { form, onSubmit };
};

export { useProfile };
