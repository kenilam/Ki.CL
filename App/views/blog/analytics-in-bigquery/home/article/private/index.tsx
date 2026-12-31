import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/analytics-in-bigquery/home/article/context';
import { Points } from './points';

const Private: React.FunctionComponent = () => {
  const { t } = useTranslation('analytics');

  return (
    <Section id='private'>
      <Paragraph>{t('article.private.rule')}</Paragraph>
      <Points />
      <Paragraph>{t('article.private.signal')}</Paragraph>
    </Section>
  );
};

export { Private };
