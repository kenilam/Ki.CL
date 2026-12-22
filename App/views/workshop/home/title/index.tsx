import React from 'react';

// Components
import { Heading } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Constants
import { TITLE_ID } from '@/views/workshop/home/constants';

// Context
import { DocumentTitle } from '@/views/context';

const Title: React.FunctionComponent = () => {
  const { t } = useTranslation();

  return (
    <>
      <DocumentTitle>{t('workshop')}</DocumentTitle>
      <Heading id={TITLE_ID} lookLike='display'>
        {t('workshop')}
      </Heading>
    </>
  );
};

export { Title };
