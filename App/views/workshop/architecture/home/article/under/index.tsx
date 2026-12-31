import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

// Partials
import { State } from './state';

const Under: React.FunctionComponent = () => {
  const { t } = useTranslation('architecture');

  return (
    <Section is='h2' title={t('article.under.title')}>
      <Passage>{t('article.under.rewrite')}</Passage>
      <Passage>{t('article.under.boot')}</Passage>
      <State />
      <Passage>{t('article.under.version')}</Passage>
    </Section>
  );
};

export { Under };
