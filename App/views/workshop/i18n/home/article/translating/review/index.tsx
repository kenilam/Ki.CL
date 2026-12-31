import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage } from '@/views/context';

// Partials
import { Loop } from './loop';

const Review: React.FunctionComponent = () => {
  const { t } = useTranslation('internationalisation');

  return (
    <>
      <Passage>{t('article.translating.review')}</Passage>
      <Passage>{t('article.translating.review_loop')}</Passage>
      <Loop />
      <Passage>{t('article.translating.review_fixes')}</Passage>
      <Passage>{t('article.translating.review_test')}</Passage>
    </>
  );
};

export { Review };
