import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/moving-login-tokens-to-es384/home/article/context';

const Existing: React.FunctionComponent = () => {
  const { t } = useTranslation('login-tokens');

  return (
    <Section id='existing'>
      <Paragraph>{t('article.existing.refresh')}</Paragraph>
      <Paragraph>{t('article.existing.release')}</Paragraph>
    </Section>
  );
};

export { Existing };
