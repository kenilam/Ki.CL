import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/stale-while-revalidate-with-an-empty-cache/home/article/context';

const Empty: React.FunctionComponent = () => {
  const { t } = useTranslation('empty-cache');

  return (
    <Section id='empty'>
      <Paragraph>{t('article.empty.first')}</Paragraph>
      <Paragraph>{t('article.empty.restart')}</Paragraph>
    </Section>
  );
};

export { Empty };
