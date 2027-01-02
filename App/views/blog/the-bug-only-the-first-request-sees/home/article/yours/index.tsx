import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/the-bug-only-the-first-request-sees/home/article/context';
import { Steps } from './steps';

const Yours: React.FunctionComponent = () => {
  const { t } = useTranslation('first-request');

  return (
    <Section id='yours'>
      <Paragraph>{t('article.yours.intro')}</Paragraph>
      <Steps />
    </Section>
  );
};

export { Yours };
