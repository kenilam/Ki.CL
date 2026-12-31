import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

// Partials
import { Needs } from './needs';

const Why: React.FunctionComponent = () => {
  const { t } = useTranslation('internationalisation');

  return (
    <Section is='h2' title={t('article.why.title')}>
      <Passage>{t('article.why.rule')}</Passage>
      <Passage>{t('article.why.intro')}</Passage>
      <Needs />
    </Section>
  );
};

export { Why };
