import React from 'react';

// Components
import { CodeBlock } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/stale-while-revalidate-with-an-empty-cache/home/article/context';
import { Times } from './times';

// Constants
import * as snippets from './snippets';

const Reproduce: React.FunctionComponent = () => {
  const { t } = useTranslation('empty-cache');

  return (
    <Section id='reproduce'>
      <Paragraph>{t('article.reproduce.key')}</Paragraph>
      <Paragraph>{t('article.reproduce.header')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='text'>
        {snippets.REQUEST}
      </CodeBlock>
      <Paragraph>{t('article.reproduce.production')}</Paragraph>
      <Paragraph>{t('article.reproduce.local')}</Paragraph>
      <Times />
      <Paragraph>{t('article.reproduce.status')}</Paragraph>
    </Section>
  );
};

export { Reproduce };
