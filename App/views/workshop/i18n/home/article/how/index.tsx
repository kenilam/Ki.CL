import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

// Partials
import { Overview } from './overview';
import { Parts } from './parts';

const How: React.FunctionComponent = () => {
  const { t } = useTranslation('internationalisation');

  return (
    <Section is='h2' title={t('article.how.title')}>
      <Passage>{t('article.how.browser')}</Passage>
      <Passage>{t('article.how.select')}</Passage>
      <Passage>{t('article.how.parts')}</Passage>
      <Parts />
      <Overview />
      <Passage>{t('article.how.startup')}</Passage>
      <Passage>{t('article.how.source')}</Passage>
    </Section>
  );
};

export { How };
