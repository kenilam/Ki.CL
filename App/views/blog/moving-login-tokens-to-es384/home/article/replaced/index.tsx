import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/moving-login-tokens-to-es384/home/article/context';

const Replaced: React.FunctionComponent = () => {
  const { t } = useTranslation('login-tokens');

  return (
    <Section id='replaced'>
      <Paragraph>{t('article.replaced.advisory')}</Paragraph>
      <Paragraph>{t('article.replaced.reason')}</Paragraph>
    </Section>
  );
};

export { Replaced };
