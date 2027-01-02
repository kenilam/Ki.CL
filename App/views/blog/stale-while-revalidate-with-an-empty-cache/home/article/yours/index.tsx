import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/stale-while-revalidate-with-an-empty-cache/home/article/context';
import { Steps } from './steps';

const Yours: React.FunctionComponent = () => {
  const { t } = useTranslation('empty-cache');

  return (
    <Section id='yours'>
      <Paragraph>{t('article.yours.intro')}</Paragraph>
      <Steps />
    </Section>
  );
};

export { Yours };
