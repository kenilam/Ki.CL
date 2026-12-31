import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/let-the-browser-run-your-search-form/home/article/context';

const Knows: React.FunctionComponent = () => {
  const { t } = useTranslation('search-form');

  return (
    <Section id='knows'>
      <Paragraph>{t('article.knows.where')}</Paragraph>
      <Paragraph>{t('article.knows.state')}</Paragraph>
      <Paragraph>{t('article.knows.form')}</Paragraph>
    </Section>
  );
};

export { Knows };
