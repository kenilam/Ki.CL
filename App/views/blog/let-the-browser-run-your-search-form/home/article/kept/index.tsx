import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/let-the-browser-run-your-search-form/home/article/context';

const Kept: React.FunctionComponent = () => {
  const { t } = useTranslation('search-form');

  return (
    <Section id='kept'>
      <Paragraph>{t('article.kept.state')}</Paragraph>
      <Paragraph>{t('article.kept.fits')}</Paragraph>
      <Paragraph>{t('article.kept.tested')}</Paragraph>
    </Section>
  );
};

export { Kept };
