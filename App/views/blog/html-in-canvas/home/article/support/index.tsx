import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/html-in-canvas/home/article/context';

const Support: React.FunctionComponent = () => {
  const { t } = useTranslation('html-in-canvas');

  return (
    <Section id='support'>
      <Paragraph>{t('article.support.browsers')}</Paragraph>
      <Paragraph>{t('article.support.fallback')}</Paragraph>
    </Section>
  );
};

export { Support };
