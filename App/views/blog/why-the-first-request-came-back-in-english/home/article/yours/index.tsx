import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/why-the-first-request-came-back-in-english/home/article/context';

const Yours: React.FunctionComponent = () => {
  const { t } = useTranslation('first-request');

  return (
    <Section id='yours'>
      <Paragraph>{t('article.yours.test')}</Paragraph>
    </Section>
  );
};

export { Yours };
