import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

// Partials
import { Limits } from './limits';
import { Paragraphs } from './paragraphs';
import { Review } from './review';
import { Tokens } from './tokens';

const Translating: React.FunctionComponent = () => {
  const { t } = useTranslation('internationalisation');

  return (
    <Section is='h2' title={t('article.translating.title')}>
      <Passage>{t('article.translating.job')}</Passage>
      <Passage>{t('article.translating.prompt')}</Passage>
      <Passage>{t('article.translating.tokens')}</Passage>
      <Tokens />
      <Passage>{t('article.translating.checks')}</Passage>
      <Review />
      <Paragraphs />
      <Passage>{t('article.translating.providers')}</Passage>
      <Limits />
    </Section>
  );
};

export { Translating };
