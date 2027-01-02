import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/why-the-first-request-came-back-in-english/home/article/context';

const Symptom: React.FunctionComponent = () => {
  const { t } = useTranslation('first-request');

  return (
    <Section id='symptom'>
      <Paragraph>{t('article.symptom.languages')}</Paragraph>
      <Paragraph>{t('article.symptom.found')}</Paragraph>
      <Paragraph>{t('article.symptom.hidden')}</Paragraph>
    </Section>
  );
};

export { Symptom };
