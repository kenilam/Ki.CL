import React from 'react';

// Components
import { Button } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Constants
import { RESUME_ENTRY_ID } from '@/views/constants';

const Resume: React.FunctionComponent = () => {
  const { t } = useTranslation();

  return (
    <Button command='show-modal' commandfor={RESUME_ENTRY_ID} lookLikeHyperLink>
      {t('resume')}
    </Button>
  );
};

export { Resume };
