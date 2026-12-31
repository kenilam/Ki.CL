import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

// Partials
import { Overview } from './overview';
import { Steps } from './steps';

const Load: React.FunctionComponent = () => {
  const { t } = useTranslation('architecture');

  return (
    <Section is='h2' title={t('article.load.title')}>
      <Overview />
      <Passage>{t('article.load.intro')}</Passage>
      <Steps />
    </Section>
  );
};

export { Load };
