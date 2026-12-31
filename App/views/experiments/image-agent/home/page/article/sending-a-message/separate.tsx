import React from 'react';

// Components
import { Heading } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage } from '@/views/context';

const Separate: React.FunctionComponent = () => {
  const { t } = useTranslation('image-agent');

  return (
    <>
      <Heading is='h4' lookLike='h2'>
        {t('article.sending.title', { context: 'separate' })}
      </Heading>
      <Passage>{t('article.sending.one_turn')}</Passage>
      <Passage>{t('article.sending.same_write')}</Passage>
      <Passage>{t('article.sending.idle')}</Passage>
      <Passage>{t('article.sending.streams')}</Passage>
    </>
  );
};

export { Separate };
