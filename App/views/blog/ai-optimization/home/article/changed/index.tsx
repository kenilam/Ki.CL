import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/ai-optimization/home/article/context';

const Changed: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');

  return (
    <Section id='changed'>
      <Paragraph>{t('article.changed.words')}</Paragraph>
      <Paragraph>{t('article.changed.markdown')}</Paragraph>
      <Paragraph>{t('article.changed.rich')}</Paragraph>
      <Paragraph>{t('article.changed.unknown')}</Paragraph>
    </Section>
  );
};

export { Changed };
