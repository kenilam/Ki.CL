import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/moving-login-tokens-to-es384/home/article/context';

const Yours: React.FunctionComponent = () => {
  const { t } = useTranslation('login-tokens');

  return (
    <Section id='yours'>
      <Paragraph>{t('article.yours.search')}</Paragraph>
    </Section>
  );
};

export { Yours };
