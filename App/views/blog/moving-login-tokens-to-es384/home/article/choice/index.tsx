import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/moving-login-tokens-to-es384/home/article/context';
import { Sizes } from './sizes';

const Choice: React.FunctionComponent = () => {
  const { t } = useTranslation('login-tokens');

  return (
    <Section id='choice'>
      <Paragraph>{t('article.choice.quantum')}</Paragraph>
      <Paragraph>{t('article.choice.size')}</Paragraph>
      <Sizes />
      <Paragraph>{t('article.choice.limit')}</Paragraph>
      <Paragraph>{t('article.choice.es384')}</Paragraph>
    </Section>
  );
};

export { Choice };
