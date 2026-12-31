import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/analytics-in-bigquery/home/article/context';

const Why: React.FunctionComponent = () => {
  const { t } = useTranslation('analytics');

  return (
    <Section id='why'>
      <Paragraph>{t('article.why.logs')}</Paragraph>
      <Paragraph>{t('article.why.sql')}</Paragraph>
      <Paragraph>{t('article.why.nothing')}</Paragraph>
      <Paragraph>{t('article.why.columns')}</Paragraph>
      <Paragraph>{t('article.why.cost')}</Paragraph>
      <Paragraph>{t('article.why.tradeoff')}</Paragraph>
    </Section>
  );
};

export { Why };
