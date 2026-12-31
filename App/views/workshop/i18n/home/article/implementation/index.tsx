import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

const Implementation: React.FunctionComponent = () => {
  const { t } = useTranslation('internationalisation');

  return (
    <Section is='h2' title={t('article.implementation.title')}>
      <Passage>{t('article.implementation.code')}</Passage>
    </Section>
  );
};

export { Implementation };
