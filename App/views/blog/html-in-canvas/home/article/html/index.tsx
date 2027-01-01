import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/html-in-canvas/home/article/context';

const Html: React.FunctionComponent = () => {
  const { t } = useTranslation('html-in-canvas');

  return (
    <Section id='html'>
      <Paragraph>{t('article.html.tree')}</Paragraph>
      <Paragraph>{t('article.html.place')}</Paragraph>
      <Paragraph>{t('article.html.tested')}</Paragraph>
    </Section>
  );
};

export { Html };
