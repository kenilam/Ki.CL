import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/moving-login-tokens-to-es384/home/article/context';
import { Signing } from './signing';

const Signed: React.FunctionComponent = () => {
  const { t } = useTranslation('login-tokens');

  return (
    <Section id='signed'>
      <Paragraph>{t('article.signed.token')}</Paragraph>
      <Paragraph>{t('article.signed.signature')}</Paragraph>
      <Signing />
      <Paragraph>{t('article.signed.ed25519')}</Paragraph>
    </Section>
  );
};

export { Signed };
