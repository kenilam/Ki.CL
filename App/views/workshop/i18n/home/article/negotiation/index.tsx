import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

// Partials
import { Matches } from './matches';
import { Examples } from './examples';

const Negotiation: React.FunctionComponent = () => {
  const { t } = useTranslation('internationalisation');

  return (
    <Section is='h2' title={t('article.negotiation.title')}>
      <Passage>{t('article.negotiation.header_intro')}</Passage>
      <Passage>{t('article.negotiation.header')}</Passage>
      <Passage>{t('article.negotiation.entries')}</Passage>
      <Passage>{t('article.negotiation.list')}</Passage>
      <Passage>{t('article.negotiation.matching')}</Passage>
      <Matches />
      <Passage>{t('article.negotiation.complete')}</Passage>
      <Examples />
      <Passage>{t('article.negotiation.note')}</Passage>
    </Section>
  );
};

export { Negotiation };
