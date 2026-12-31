import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/let-the-browser-run-your-search-form/home/article/context';

const Check: React.FunctionComponent = () => {
  const { t } = useTranslation('search-form');

  return (
    <Section id='check'>
      <Paragraph>{t('article.check.enter')}</Paragraph>
      <Paragraph>{t('article.check.label')}</Paragraph>
    </Section>
  );
};

export { Check };
