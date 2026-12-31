import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

// Partials
import { Reasons } from './reasons';

const Origin: React.FunctionComponent = () => {
  const { t } = useTranslation('architecture');

  return (
    <Section is='h2' title={t('article.origin.title')}>
      <Passage>{t('article.origin.goal')}</Passage>
      <Passage>{t('article.origin.browser')}</Passage>
      <Passage>{t('article.origin.decision')}</Passage>
      <Passage>{t('article.origin.control')}</Passage>
      <Reasons />
      <Passage>{t('article.origin.effect_origin')}</Passage>
      <Passage>{t('article.origin.effect_move')}</Passage>
      <Passage>{t('article.origin.production')}</Passage>
    </Section>
  );
};

export { Origin };
