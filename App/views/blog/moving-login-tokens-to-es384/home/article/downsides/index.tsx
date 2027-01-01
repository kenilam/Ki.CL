import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/moving-login-tokens-to-es384/home/article/context';
import { Points } from './points';

const Downsides: React.FunctionComponent = () => {
  const { t } = useTranslation('login-tokens');

  return (
    <Section id='downsides'>
      <Paragraph>{t('article.downsides.intro')}</Paragraph>
      <Points />
      <Paragraph>{t('article.downsides.outcome')}</Paragraph>
    </Section>
  );
};

export { Downsides };
