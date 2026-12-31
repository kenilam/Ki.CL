import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/let-the-browser-run-your-search-form/home/article/context';
import { Demo } from './demo';

const Tick: React.FunctionComponent = () => {
  const { t } = useTranslation('search-form');

  return (
    <Section id='tick'>
      <Paragraph>{t('article.tick.notice')}</Paragraph>
      <Paragraph>{t('article.tick.missed')}</Paragraph>
      <Demo />
      <Paragraph>{t('article.tick.why')}</Paragraph>
      <Paragraph>{t('article.tick.input')}</Paragraph>
    </Section>
  );
};

export { Tick };
