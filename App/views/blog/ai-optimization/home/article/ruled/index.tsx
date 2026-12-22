import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/ai-optimization/home/article/context';

const Ruled: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');

  return (
    <Section id='ruled'>
      <Paragraph>{t('article.ruled.server')}</Paragraph>
      <Paragraph>{t('article.ruled.headless')}</Paragraph>
      <Paragraph>{t('article.ruled.copy')}</Paragraph>
      <Paragraph>{t('article.ruled.cloaking')}</Paragraph>
    </Section>
  );
};

export { Ruled };
