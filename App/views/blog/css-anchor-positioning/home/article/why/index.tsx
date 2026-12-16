import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/css-anchor-positioning/home/article/context';

const Why: React.FunctionComponent = () => {
  const { t } = useTranslation(['anchor-positioning', 'arm']);

  return (
    <Section id='why'>
      <Paragraph>{t('article.why.row')}</Paragraph>
      <Paragraph>{t('article.why.flex')}</Paragraph>
      <Paragraph>{t('article.why.site')}</Paragraph>
      <Paragraph>{t('article.why.demos')}</Paragraph>
    </Section>
  );
};

export { Why };
