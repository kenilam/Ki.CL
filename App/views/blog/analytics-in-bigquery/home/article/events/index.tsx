import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/analytics-in-bigquery/home/article/context';
import { Kinds } from './kinds';

const Events: React.FunctionComponent = () => {
  const { t } = useTranslation('analytics');

  return (
    <Section id='events'>
      <Paragraph>{t('article.events.six')}</Paragraph>
      <Kinds />
      <Paragraph>{t('article.events.place')}</Paragraph>
      <Paragraph>{t('article.events.programs')}</Paragraph>
    </Section>
  );
};

export { Events };
