import React from 'react';

// Components
import { Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

const Drew: React.FunctionComponent = () => {
  const { t } = useTranslation('about');

  return (
    <>
      <Text is='strong' lookLike='h3'>
        {t('lead')}
      </Text>
      <Text is='span'>{t('lead_material')}</Text>
    </>
  );
};

export { Drew };
